import { describe, expect, it } from "vitest";
import { emailEnquiriesConfigured } from "./enquiries";

describe("email enquiry provider readiness", () => {
  it("does not advertise a misleading email form without every server secret", () => {
    expect(emailEnquiriesConfigured({} as NodeJS.ProcessEnv)).toBe(false);
    expect(emailEnquiriesConfigured({ RESEND_API_KEY: "key", ENQUIRY_TO_EMAIL: "info@datagram.ng" } as NodeJS.ProcessEnv)).toBe(false);
  });

  it("is available only with provider key, recipient and verified sender configuration", () => {
    expect(emailEnquiriesConfigured({ RESEND_API_KEY: "key", ENQUIRY_TO_EMAIL: "info@datagram.ng", ENQUIRY_FROM_EMAIL: "DataGram <enquiries@datagram.ng>" } as NodeJS.ProcessEnv)).toBe(true);
  });
});
