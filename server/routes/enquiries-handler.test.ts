import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitEmailEnquiry } from "./enquiries";

const payload = (email: string) => ({ name: "Ada User", email, phone: "", location: "Lagos", enquiryType: "service", subject: "Whole-building WiFi", message: "Please assess coverage for a two-floor office.", sourcePath: "/services/whole-premises", contextId: "whole-premises", website: "", startedAt: Date.now() - 5000 });

function responseMock() {
  const result = { statusCode: 200, body: undefined as unknown, headers: {} as Record<string, string> };
  const response = {
    setHeader: (name: string, value: string) => { result.headers[name] = value; },
    status: (code: number) => { result.statusCode = code; return response; },
    json: (body: unknown) => { result.body = body; return response; },
  };
  return { response, result };
}

describe("email enquiry endpoint", () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = "test-key";
    process.env.ENQUIRY_TO_EMAIL = "info@datagram.ng";
    process.env.ENQUIRY_FROM_EMAIL = "DataGram <enquiries@datagram.ng>";
  });
  afterEach(() => vi.unstubAllGlobals());

  it("reports provider acceptance without claiming confirmed delivery", async () => {
    const provider = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "email-id" }), { status: 200 }));
    vi.stubGlobal("fetch", provider);
    const { response, result } = responseMock();
    await submitEmailEnquiry({ body: payload("accepted@example.com"), ip: "198.51.100.10", socket: {} } as any, response as any, vi.fn());
    expect(result.statusCode).toBe(202);
    expect(result.body).toMatchObject({ status: "accepted" });
    expect(JSON.stringify(result.body)).toContain("does not confirm final delivery");
    const sent = JSON.parse(provider.mock.calls[0][1].body);
    expect(sent.to).toEqual(["info@datagram.ng"]);
    expect(sent.reply_to).toBe("accepted@example.com");
  });

  it("returns a retryable failure when the provider rejects the request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("rejected", { status: 500 })));
    const { response, result } = responseMock();
    await submitEmailEnquiry({ body: payload("retry@example.com"), ip: "198.51.100.11", socket: {} } as any, response as any, vi.fn());
    expect(result.statusCode).toBe(502);
    expect(JSON.stringify(result.body)).toContain("still in the form");
  });
});
