import { afterEach, describe, expect, it, vi } from "vitest";
import configHandler from "./enquiries-config";
import emailHandler from "./enquiries-email";

function response() {
  const state = { status: 200, body: undefined as unknown };
  const res = { setHeader: vi.fn(), status(code: number) { state.status = code; return res; }, json(body: unknown) { state.body = body; } };
  return { state, res };
}

afterEach(() => {
  delete process.env.RESEND_API_KEY;
  delete process.env.ENQUIRY_TO_EMAIL;
  delete process.env.ENQUIRY_FROM_EMAIL;
  vi.unstubAllGlobals();
});

describe("standalone Vercel enquiry functions", () => {
  it("reports availability only when all Resend values exist", () => {
    const first = response();
    configHandler({ method: "GET" }, first.res);
    expect(first.state.body).toEqual({ emailAvailable: false, provider: "resend" });
    process.env.RESEND_API_KEY = "test-key";
    process.env.ENQUIRY_TO_EMAIL = "info@datagram.ng";
    process.env.ENQUIRY_FROM_EMAIL = "DataGram <enquiries@datagram.ng>";
    const second = response();
    configHandler({ method: "GET" }, second.res);
    expect(second.state.body).toEqual({ emailAvailable: true, provider: "resend" });
  });

  it("submits a validated enquiry to Resend", async () => {
    process.env.RESEND_API_KEY = "test-key";
    process.env.ENQUIRY_TO_EMAIL = "info@datagram.ng";
    process.env.ENQUIRY_FROM_EMAIL = "DataGram <enquiries@datagram.ng>";
    const provider = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", provider);
    const result = response();
    await emailHandler({ method: "POST", headers: { origin: "https://www.datagram.ng", "x-forwarded-for": "203.0.113.10" }, body: { name: "Test User", email: "test@example.com", phone: "", location: "Lagos", enquiryType: "general", subject: "Test enquiry", message: "A valid non-sensitive test enquiry.", sourcePath: "/contact", contextId: "test", website: "", startedAt: Date.now() - 5000 } }, result.res);
    expect(result.state.status).toBe(202);
    expect(provider).toHaveBeenCalledOnce();
  });
});
