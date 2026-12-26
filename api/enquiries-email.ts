type Request = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
};
type Response = {
  setHeader(name: string, value: string): void;
  status(code: number): Response;
  json(body: unknown): void;
};
type Payload = {
  name: string;
  email: string;
  phone: string;
  location: string;
  enquiryType: "product" | "service" | "installation" | "location" | "general";
  subject: string;
  message: string;
  sourcePath: string;
  contextId: string;
  website: string;
  startedAt: number;
};

const attempts = new Map<string, { count: number; resetAt: number }>();
const duplicates = new Map<string, number>();
const allowedTypes = new Set<Payload["enquiryType"]>(["product", "service", "installation", "location", "general"]);
const allowedOrigins = new Set(["https://www.datagram.ng", "https://datagram.ng"]);
const WINDOW_MS = 15 * 60 * 1000;
const DUPLICATE_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function parsePayload(body: unknown): Payload | null {
  let value = body;
  if (typeof value === "string") {
    try { value = JSON.parse(value); } catch { return null; }
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const payload: Payload = {
    name: text(input.name, 101), email: text(input.email, 255), phone: text(input.phone, 41), location: text(input.location, 121),
    enquiryType: text(input.enquiryType, 20) as Payload["enquiryType"], subject: text(input.subject, 141), message: text(input.message, 4001),
    sourcePath: text(input.sourcePath, 301), contextId: text(input.contextId, 121), website: text(input.website, 1), startedAt: input.startedAt as number,
  };
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
  if (payload.name.length < 2 || payload.name.length > 100 || !validEmail || payload.email.length > 254 || payload.phone.length > 40 || payload.location.length > 120 || !allowedTypes.has(payload.enquiryType) || payload.subject.length < 2 || payload.subject.length > 140 || payload.message.length < 10 || payload.message.length > 4000 || !payload.sourcePath.startsWith("/") || payload.sourcePath.length > 300 || payload.contextId.length > 120 || payload.website || !Number.isInteger(payload.startedAt) || payload.startedAt <= 0) return null;
  return payload;
}

function safe(value: string) { return value.replace(/[<>]/g, ""); }
function reference(now = new Date()) { return `DG-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${Math.floor(Math.random() * 36 ** 5).toString(36).toUpperCase().padStart(5, "0")}`; }
function clientKey(req: Request) { const value = req.headers["x-forwarded-for"]; return (Array.isArray(value) ? value[0] : value)?.split(",")[0]?.trim() || "unknown"; }

async function fingerprint(payload: Payload) {
  const bytes = new TextEncoder().encode(`${payload.email.toLowerCase()}|${payload.subject}|${payload.message}|${payload.contextId}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export default async function handler(req: Request, res: Response) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const origin = req.headers.origin;
  if (typeof origin === "string" && !allowedOrigins.has(origin)) return res.status(403).json({ error: "Origin not allowed" });
  if (!process.env.RESEND_API_KEY || !process.env.ENQUIRY_TO_EMAIL || !process.env.ENQUIRY_FROM_EMAIL) return res.status(503).json({ error: "Email enquiries are temporarily unavailable. Please use WhatsApp or call DataGram." });

  const enquiry = parsePayload(req.body);
  if (!enquiry) return res.status(400).json({ error: "Please review the highlighted enquiry details." });
  const now = Date.now();
  if (now - enquiry.startedAt < 2500 || now - enquiry.startedAt > 24 * 60 * 60 * 1000) return res.status(400).json({ error: "Please refresh the form and try again." });

  const key = clientKey(req);
  const existing = attempts.get(key);
  const attempt = !existing || existing.resetAt <= now ? { count: 0, resetAt: now + WINDOW_MS } : existing;
  attempt.count += 1;
  attempts.set(key, attempt);
  res.setHeader("RateLimit-Limit", String(MAX_ATTEMPTS));
  res.setHeader("RateLimit-Remaining", String(Math.max(0, MAX_ATTEMPTS - attempt.count)));
  if (attempt.count > MAX_ATTEMPTS) return res.status(429).json({ error: "Too many attempts. Please wait before trying again." });

  const hash = await fingerprint(enquiry);
  if ((duplicates.get(hash) || 0) > now) return res.status(409).json({ error: "This enquiry was already submitted recently." });
  const id = reference();
  const lines = [
    `Reference: ${id}`, `Type: ${enquiry.enquiryType}`, `Subject: ${safe(enquiry.subject)}`, `Name: ${safe(enquiry.name)}`,
    `Email: ${safe(enquiry.email)}`, `Phone: ${safe(enquiry.phone || "Not provided")}`, `Location: ${safe(enquiry.location || "Not provided")}`,
    `Context: ${safe(enquiry.contextId || "Not provided")}`, `Source: ${safe(enquiry.sourcePath)}`, "", safe(enquiry.message),
  ];

  try {
    const provider = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.ENQUIRY_FROM_EMAIL, to: [process.env.ENQUIRY_TO_EMAIL], reply_to: enquiry.email, subject: `[${id}] ${enquiry.subject.replace(/[\r\n]/g, " ")}`, text: lines.join("\n") }),
    });
    if (!provider.ok) {
      console.error("Email provider rejected enquiry", provider.status, (await provider.text()).slice(0, 500));
      return res.status(502).json({ error: "The email provider did not accept the enquiry. Your details are still in the form; please retry or use WhatsApp." });
    }
    duplicates.set(hash, now + DUPLICATE_MS);
    return res.status(202).json({ reference: id, status: "accepted", message: "Your enquiry was accepted by our email provider. This does not confirm final delivery." });
  } catch (error) {
    console.error("Email enquiry provider error", error);
    return res.status(502).json({ error: "Email submission is currently unavailable. Your details are still in the form; please retry or use WhatsApp." });
  }
}
