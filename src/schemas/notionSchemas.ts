import { z } from "zod";

export const notionSearchSchema = z.object({
  query: z.string().min(1).max(500),
  requestingAgent: z.string().max(120).optional()
});

export const notionGetPageSchema = z.object({
  pageId: z.string().min(8).max(80),
  requestingAgent: z.string().max(120).optional()
});

export const notionCreatePageSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1).max(20000),
  parentPageId: z.string().min(8).max(80).optional(),
  requestingAgent: z.string().max(120).optional()
});

export const notionAppendToPageSchema = z.object({
  pageId: z.string().min(8).max(80),
  content: z.string().min(1).max(20000),
  requestingAgent: z.string().max(120).optional()
});
