import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  notionAppendToPageSchema,
  notionCreatePageSchema,
  notionGetPageSchema,
  notionSearchSchema
} from "./schemas/notionSchemas.js";
import { projectGetContextSchema } from "./schemas/projectSchemas.js";
import { missionLogDecisionSchema } from "./schemas/missionSchemas.js";
import { codexGeneratePromptSchema } from "./schemas/codexSchemas.js";
import { notionAppendToPage, notionCreatePage, notionGetPage, notionSearch } from "./notion/notionTools.js";
import { projectGetContext, projectListApps } from "./tools/projectTools.js";
import { missionLogDecision } from "./tools/missionTools.js";
import { codexGeneratePrompt } from "./tools/codexTools.js";

function textResponse(data: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }]
  };
}

const server = new McpServer({
  name: "notion-mcp",
  version: "0.1.0"
});

server.registerTool(
  "notion_search",
  {
    title: "Search Notion",
    description: "Search the connected Notion workspace for pages matching a query. Risk: read.",
    inputSchema: notionSearchSchema.shape,
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true }
  },
  async (input) => textResponse(await notionSearch(input))
);

server.registerTool(
  "notion_get_page",
  {
    title: "Get Notion Page",
    description: "Retrieve a Notion page and its block content. Risk: read.",
    inputSchema: notionGetPageSchema.shape,
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true }
  },
  async (input) => textResponse(await notionGetPage(input))
);

server.registerTool(
  "notion_create_page",
  {
    title: "Create Notion Page",
    description: "Create a new Notion page under the configured root page or provided parent page. Risk: safe_write.",
    inputSchema: notionCreatePageSchema.shape,
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false }
  },
  async (input) => textResponse(await notionCreatePage(input))
);

server.registerTool(
  "notion_append_to_page",
  {
    title: "Append To Notion Page",
    description: "Append content to an existing Notion page without replacing or deleting content. Risk: safe_write.",
    inputSchema: notionAppendToPageSchema.shape,
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false }
  },
  async (input) => textResponse(await notionAppendToPage(input))
);

server.registerTool(
  "project_list_apps",
  {
    title: "List Configured Apps",
    description: "Return app/project names configured for this workspace. Risk: read.",
    inputSchema: {},
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true }
  },
  async (input) => textResponse(await projectListApps(input))
);

server.registerTool(
  "project_get_context",
  {
    title: "Get Project Context",
    description: "Retrieve configured project context. Risk: read.",
    inputSchema: projectGetContextSchema.shape,
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true }
  },
  async (input) => textResponse(await projectGetContext(input))
);

server.registerTool(
  "mission_log_decision",
  {
    title: "Log Project Decision",
    description: "Log an architecture, product, business, security, or implementation decision to Notion. Risk: safe_write.",
    inputSchema: missionLogDecisionSchema.shape,
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false }
  },
  async (input) => textResponse(await missionLogDecision(input))
);

server.registerTool(
  "codex_generate_prompt",
  {
    title: "Generate Codex Prompt",
    description: "Generate a Codex-ready implementation prompt from configured project context and a current goal. Risk: read.",
    inputSchema: codexGeneratePromptSchema.shape,
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: false }
  },
  async (input) => textResponse(await codexGeneratePrompt(input))
);

const transport = new StdioServerTransport();
await server.connect(transport);
