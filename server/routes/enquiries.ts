import type { RequestHandler } from "express";
import { createHash } from "node:crypto";
import { buildEnquiryReference, enquirySchema } from "../../shared/enquiry";

type Attempt = { count: number; resetAt: number };
const attempts = new Map<string, Attempt>();
const duplicates = new Map<string, number>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const DUPLICATE_MS = 5 * 60 * 1000;

export function emailEnquiriesConfigured(env = process.env) {
  return Boolean(env.RESEND_API_KEY && env.ENQUIRY_TO_EMAIL && env.ENQUIRY_FROM_EMAIL);
}

function safeText(value: string) {
  return value.replace(/[<>]/g, "");
}

function clientKey(req: Parameters<RequestHandler>[0]) {
  return req.ip || req.socket.remoteAddress || "unknown";
}

export const getEnquiryConfiguration: RequestHandler = (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({ emailAvailable: emailEnquiriesConfigured(), provider: "resend" });
};

export const submitEmailEnquiry: RequestHandler = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!emailEnquiriesConfigured()) {
    return res.status(503).json({ error: "Email enquiries are temporarily unavailable. Please use WhatsApp or call DataGram." });
  }

  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Please review the highlighted enquiry details." });
  const enquiry = parsed.data;
  const now = Date.now();
  if (now - enquiry.startedAt < 2500 || now - enquiry.startedAt > 24 * 60 * 60 * 1000) {
    return res.status(400).json({ error: "Please refresh the form and try again." });
  }

  const key = clientKey(req);
  const current = attempts.get(key);
  const attempt = !current || current.resetAt <= now ? { count: 0, resetAt: now + WINDOW_MS } : current;
  attempt.count += 1;
  attempts.set(key, attempt);
  res.setHeader("RateLimit-Limit", String(MAX_ATTEMPTS));
  res.setHeader("RateLimit-Remaining", String(Math.max(0, MAX_ATTEMPTS - attempt.count)));
  if (attempt.count > MAX_ATTEMPTS) return res.status(429).json({ error: "Too many attempts. Please wait before trying again." });

  const fingerprint = createHash("sha256")
    .update(`${enquiry.email.toLowerCase()}|${enquiry.subject}|${enquiry.message}|${enquiry.contextId}`)
    .digest("hex");
  const duplicateUntil = duplicates.get(fingerprint) || 0;
  if (duplicateUntil > now) return res.status(409).json({ error: "This enquiry was already submitted recently." });

  const reference = buildEnquiryReference();
  const lines = [
    `Reference: ${reference}`,
    `Type: ${enquiry.enquiryType}`,
    `Subject: ${safeText(enquiry.subject)}`,
    `Name: ${safeText(enquiry.name)}`,
    `Email: ${safeText(enquiry.email)}`,
    `Phone: ${safeText(enquiry.phone || "Not provided")}`,
    `Location: ${safeText(enquiry.location || "Not provided")}`,
    `Context: ${safeText(enquiry.contextId || "Not provided")}`,
    `Source: ${safeText(enquiry.sourcePath)}`,
    "",
    safeText(enquiry.message),
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL,
        to: [process.env.ENQUIRY_TO_EMAIL],
        reply_to: enquiry.email,
        subject: `[${reference}] ${enquiry.subject}`,
        text: lines.join("\n"),
      }),
    });
    if (!response.ok) {
      console.error("Email provider rejected enquiry", response.status, await response.text());
      return res.status(502).json({ error: "The email provider did not accept the enquiry. Your details are still in the form; please retry or use WhatsApp." });
    }
    duplicates.set(fingerprint, now + DUPLICATE_MS);
    return res.status(202).json({
      reference,
      status: "accepted",
      message: "Your enquiry was accepted by our email provider. This does not confirm final delivery.",
    });
  } catch (error) {
    console.error("Email enquiry provider error", error);
    return res.status(502).json({ error: "Email submission is currently unavailable. Your details are still in the form; please retry or use WhatsApp." });
  }
};

