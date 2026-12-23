import type { EnquiryPayload } from "@shared/enquiry";

export type EnquiryContext = {
  type: EnquiryPayload["enquiryType"];
  subject: string;
  contextId?: string;
  sourcePath: string;
};

export type CustomerEnquiry = Pick<EnquiryPayload, "name" | "email" | "phone" | "location" | "message">;

export function buildWhatsAppMessage(context: EnquiryContext, form: CustomerEnquiry) {
  return [
    "Hello DataGram, I would like to make an enquiry.",
    "",
    `Regarding: ${context.subject}`,
    context.contextId ? `Reference: ${context.contextId}` : "",
    form.name ? `Name: ${form.name}` : "",
    form.phone ? `Phone: ${form.phone}` : "",
    form.email ? `Email: ${form.email}` : "",
    form.location ? `Location: ${form.location}` : "",
    form.message ? `Requirements: ${form.message}` : "",
    `Source: ${context.sourcePath}`,
  ].filter(Boolean).join("\n");
}

