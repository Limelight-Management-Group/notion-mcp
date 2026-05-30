import { z } from "zod";

export const missionLogDecisionSchema = z.object({
  projectName: z.string().min(1).max(120),
  decisionTitle: z.string().min(1).max(200),
  decisionDetails: z.string().min(1).max(20000),
  category: z.enum(["architecture", "product", "business", "implementation", "security"]).default("implementation"),
  requestingAgent: z.string().max(120).optional()
});
