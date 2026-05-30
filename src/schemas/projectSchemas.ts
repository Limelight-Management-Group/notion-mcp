import { z } from "zod";

export const projectGetContextSchema = z.object({
  projectName: z.string().min(1).max(120),
  requestingAgent: z.string().max(120).optional()
});
