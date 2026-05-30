import type { RiskLevel } from "../types/index.js";

export const riskLevels: Record<RiskLevel, { allowsExecution: boolean; description: string }> = {
  read: {
    allowsExecution: true,
    description: "Read-only actions such as searching Notion or retrieving project context."
  },
  safe_write: {
    allowsExecution: true,
    description: "Append-only or create-only documentation writes."
  },
  operational: {
    allowsExecution: false,
    description: "Live operational actions reserved for future approved connectors."
  },
  restricted: {
    allowsExecution: false,
    description: "Destructive, sensitive, financial, production, access, or security-changing actions."
  }
};
