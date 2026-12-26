type Request = { method?: string };
type Response = {
  setHeader(name: string, value: string): void;
  status(code: number): Response;
  json(body: unknown): void;
};

export default function handler(req: Request, res: Response) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method && req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const emailAvailable = Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL && process.env.ENQUIRY_FROM_EMAIL);
  return res.status(200).json({ emailAvailable, provider: "resend" });
}
