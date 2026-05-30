import { riskLevels } from "./riskLevels.js";
import type { RiskLevel } from "../types/index.js";

export function assertRiskAllowed(toolName: string, riskLevel: RiskLevel): void {
  const policy = riskLevels[riskLevel];
  if (!policy?.allowsExecution) {
    throw new Error(`${toolName} has risk level ${riskLevel}, which is not executable in V1.`);
  }
}
