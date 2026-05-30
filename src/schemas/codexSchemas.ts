import { z } from "zod";

export const codexGeneratePromptSchema = z.object({
  projectName: z.string().min(1).max(120),
  goal: z.string().min(1).max(2000),
  constraints: z.array(z.string().min(1).max(500)).default([]),
  requestingAgent: z.string().max(120).optional()
});
