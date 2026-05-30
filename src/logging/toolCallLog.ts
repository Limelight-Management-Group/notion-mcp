import { randomUUID } from "node:crypto";
import { writeAuditLog } from "./auditLog.js";
import { assertRiskAllowed } from "../security/permissions.js";
import type { AuditLogEntry, RiskLevel } from "../types/index.js";

type AuditContext = {
  requestingAgent?: string;
  projectName?: string;
  notionPageId?: string;
};

function summarizeInput(input: unknown): string {
  const serialized = JSON.stringify(input);
  if (!serialized) return "";
  return serialized.length > 900 ? `${serialized.slice(0, 900)}...` : serialized;
}

export async function runLoggedTool<TInput, TOutput>(
  toolName: string,
  riskLevel: RiskLevel,
  input: TInput,
  context: AuditContext,
  handler: () => Promise<TOutput>
): Promise<TOutput> {
  assertRiskAllowed(toolName, riskLevel);
  const started = Date.now();
  const baseEntry = {
    id: randomUUID(),
    timestamp: new Date().toISOString(),
    toolName,
    riskLevel,
    inputSummary: summarizeInput(input),
    requestingAgent: context.requestingAgent,
    projectName: context.projectName,
    notionPageId: context.notionPageId
  };

  try {
    const result = await handler();
    await writeAuditLog({
      ...baseEntry,
      success: true,
      durationMs: Date.now() - started
    } satisfies AuditLogEntry);
    return result;
  } catch (error) {
    await writeAuditLog({
      ...baseEntry,
      success: false,
      errorMessage: error instanceof Error ? error.message : String(error),
      durationMs: Date.now() - started
    } satisfies AuditLogEntry);
    throw error;
  }
}
