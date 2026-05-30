import "dotenv/config";

export type AppConfig = {
  notionToken?: string;
  notionRootPageId?: string;
  supabaseUrl?: string;
  supabaseServiceRoleKey?: string;
  mcpGatewayApiKey?: string;
  openAiApiKey?: string;
  nodeEnv: string;
  auditLogFile: string;
};

export const config: AppConfig = {
  notionToken: process.env.NOTION_TOKEN,
  notionRootPageId: process.env.NOTION_ROOT_PAGE_ID,
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  mcpGatewayApiKey: process.env.MCP_GATEWAY_API_KEY,
  openAiApiKey: process.env.OPENAI_API_KEY,
  nodeEnv: process.env.NODE_ENV ?? "development",
  auditLogFile: process.env.AUDIT_LOG_FILE ?? ".audit/tool-calls.jsonl"
};

export function requireEnv(name: keyof AppConfig, action: string): string {
  const value = config[name];
  if (!value) {
    throw new Error(`Missing required environment variable ${String(name)} for ${action}.`);
  }
  return value;
}

export function hasSupabaseConfig(): boolean {
  return Boolean(config.supabaseUrl && config.supabaseServiceRoleKey);
}
