import { describe, expect, it } from "vitest";
import { tools, TOOL_ROUTE_PATHS } from "./tools";

describe("tool route metadata", () => {
  it("defines seven distinct indexable tool routes", () => {
    expect(tools).toHaveLength(7);
    expect(new Set(TOOL_ROUTE_PATHS).size).toBe(7);
    expect(TOOL_ROUTE_PATHS.every((path) => path.startsWith("/tools/") && !path.includes("?"))).toBe(true);
  });
  it("gives every tool useful discovery copy", () => {
    for (const tool of tools) {
      expect(tool.name.length).toBeGreaterThan(5);
      expect(tool.description.length).toBeGreaterThan(40);
    }
  });
});
