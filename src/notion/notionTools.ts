import { config, requireEnv } from "../config.js";
import { runLoggedTool } from "../logging/toolCallLog.js";
import { blockToPlainText, textToParagraphBlocks } from "./notionBlocks.js";
import { getNotionClient } from "./notionClient.js";
import { mapSearchResult, pageTitle } from "./notionMappers.js";
import {
  notionAppendToPageSchema,
  notionCreatePageSchema,
  notionGetPageSchema,
  notionSearchSchema
} from "../schemas/notionSchemas.js";

export async function notionSearch(input: unknown) {
  const args = notionSearchSchema.parse(input);
  return runLoggedTool("notion_search", "read", args, { requestingAgent: args.requestingAgent }, async () => {
    const notion = getNotionClient();
    const response = await notion.search({
      query: args.query,
      filter: { property: "object", value: "page" },
      sort: { direction: "descending", timestamp: "last_edited_time" },
      page_size: 10
    });
    return { results: response.results.map(mapSearchResult) };
  });
}

export async function notionGetPage(input: unknown) {
  const args = notionGetPageSchema.parse(input);
  return runLoggedTool(
    "notion_get_page",
    "read",
    args,
    { requestingAgent: args.requestingAgent, notionPageId: args.pageId },
    async () => {
      const notion = getNotionClient();
      const page = await notion.pages.retrieve({ page_id: args.pageId });
      const blocks: any[] = [];
      let cursor: string | undefined;

      do {
        const response = await notion.blocks.children.list({
          block_id: args.pageId,
          start_cursor: cursor,
          page_size: 100
        });
        blocks.push(...response.results);
        cursor = response.next_cursor ?? undefined;
      } while (cursor);

      return {
        pageId: args.pageId,
        title: pageTitle(page),
        url: (page as any).url,
        blocks,
        plainText: blocks.map(blockToPlainText).filter(Boolean).join("\n")
      };
    }
  );
}

export async function notionCreatePage(input: unknown) {
  const args = notionCreatePageSchema.parse(input);
  const parentPageId = args.parentPageId ?? config.notionRootPageId ?? requireEnv("notionRootPageId", "creating Notion pages");
  return runLoggedTool(
    "notion_create_page",
    "safe_write",
    { ...args, parentPageId },
    { requestingAgent: args.requestingAgent, notionPageId: parentPageId },
    async () => {
      const notion = getNotionClient();
      const page = await notion.pages.create({
        parent: { page_id: parentPageId },
        properties: {
          title: {
            title: [{ type: "text", text: { content: args.title } }]
          }
        },
        children: textToParagraphBlocks(args.content)
      });
      return {
        pageId: page.id,
        title: args.title,
        url: (page as any).url,
        parentPageId
      };
    }
  );
}

export async function notionAppendToPage(input: unknown) {
  const args = notionAppendToPageSchema.parse(input);
  return runLoggedTool(
    "notion_append_to_page",
    "safe_write",
    args,
    { requestingAgent: args.requestingAgent, notionPageId: args.pageId },
    async () => {
      const notion = getNotionClient();
      const children = textToParagraphBlocks(args.content);
      await notion.blocks.children.append({
        block_id: args.pageId,
        children
      });
      return {
        pageId: args.pageId,
        appendedBlocks: children.length
      };
    }
  );
}
