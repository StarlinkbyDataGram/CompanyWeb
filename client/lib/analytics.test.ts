import { describe, expect, it } from "vitest";
import { contactChannelForHref } from "./analytics";

describe("analytics contact classification", () => {
  it.each([
    ["tel:+2349060976424", "telephone"],
    ["mailto:info@datagram.ng", "email"],
    ["https://wa.me/2349060976424", "whatsapp"],
    ["https://api.whatsapp.com/send?phone=2349060976424", "whatsapp"],
  ])("classifies %s without reading message content", (href, expected) => {
    expect(contactChannelForHref(href)).toBe(expected);
  });

  it("ignores ordinary navigation links", () => {
    expect(contactChannelForHref("https://www.datagram.ng/products")).toBeNull();
  });
});
