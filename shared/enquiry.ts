import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  location: z.string().trim().max(120).optional().default(""),
  enquiryType: z.enum(["product", "service", "installation", "location", "general"]),
  subject: z.string().trim().min(2).max(140),
  message: z.string().trim().min(10).max(4000),
  sourcePath: z.string().trim().startsWith("/").max(300),
  contextId: z.string().trim().max(120).optional().default(""),
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().int().positive(),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;

export function buildEnquiryReference(now = new Date(), random = Math.random()) {
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.floor(random * 36 ** 5).toString(36).toUpperCase().padStart(5, "0");
  return `DG-${date}-${suffix}`;
}
