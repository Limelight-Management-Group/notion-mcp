export type RiskLevel = "read" | "safe_write" | "operational" | "restricted";

export type ToolResult<T> = {
  ok: true;
  data: T;
};

export type ProjectContext = {
  projectName: string;
  status: "active" | "planned" | "paused" | "private";
  summary: string;
  notionPageId?: string;
  productionUrl?: string;
  githubRepo?: string;
  currentMission?: string;
  currentBlockers: string[];
};

export type AuditLogEntry = {
  id: string;
  timestamp: string;
  toolName: string;
  riskLevel: RiskLevel;
  inputSummary: string;
  success: boolean;
  errorMessage?: string;
  requestingAgent?: string;
  projectName?: string;
  notionPageId?: string;
  durationMs: number;
};
