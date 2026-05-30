import { describe, expect, it } from "vitest";
import { assertRiskAllowed } from "../src/security/permissions.js";
import { requiresHumanApproval } from "../src/security/approvalRules.js";

describe("permission model", () => {
  it("allows V1 read and safe_write tools", () => {
    expect(() => assertRiskAllowed("notion_search", "read")).not.toThrow();
    expect(() => assertRiskAllowed("notion_append_to_page", "safe_write")).not.toThrow();
  });

  it("blocks operational and restricted tools in V1", () => {
    expect(() => assertRiskAllowed("deploy", "operational")).toThrow();
    expect(() => assertRiskAllowed("delete_page", "restricted")).toThrow();
  });

  it("recognizes human approval actions", () => {
    expect(requiresHumanApproval("change billing or license status")).toBe(true);
    expect(requiresHumanApproval("append a project decision")).toBe(false);
  });
});
