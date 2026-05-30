import { describe, expect, it } from "vitest";
import { notionAppendToPageSchema, notionSearchSchema } from "../src/schemas/notionSchemas.js";
import { missionLogDecisionSchema } from "../src/schemas/missionSchemas.js";

describe("input validation", () => {
  it("accepts a valid Notion search", () => {
    expect(notionSearchSchema.parse({ query: "launch checklist" }).query).toBe("launch checklist");
  });

  it("rejects empty searches", () => {
    expect(() => notionSearchSchema.parse({ query: "" })).toThrow();
  });

  it("rejects obviously invalid page ids", () => {
    expect(() => notionAppendToPageSchema.parse({ pageId: "bad", content: "note" })).toThrow();
  });

  it("defaults decision category", () => {
    const parsed = missionLogDecisionSchema.parse({
      projectName: "Example App",
      decisionTitle: "Use MCP Gateway",
      decisionDetails: "Safe documentation writes route through the gateway."
    });
    expect(parsed.category).toBe("implementation");
  });
});
