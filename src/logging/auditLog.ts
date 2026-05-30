import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { appendFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { config, hasSupabaseConfig } from "../config.js";
import type { AuditLogEntry } from "../types/index.js";

let supabase: SupabaseClient | undefined;

function getSupabase(): SupabaseClient | undefined {
  if (!hasSupabaseConfig()) {
    return undefined;
  }
  supabase ??= createClient(config.supabaseUrl!, config.supabaseServiceRoleKey!, {
    auth: { persistSession: false }
  });
  return supabase;
}

export async function writeAuditLog(entry: AuditLogEntry): Promise<void> {
  const client = getSupabase();
  if (client) {
    const { error } = await client.from("tool_calls").insert({
      id: entry.id,
      timestamp: entry.timestamp,
      tool_name: entry.toolName,
      risk_level: entry.riskLevel,
      input_summary: entry.inputSummary,
      success: entry.success,
      error_message: entry.errorMessage,
      requesting_agent: entry.requestingAgent,
      project_name: entry.projectName,
      notion_page_id: entry.notionPageId,
      duration_ms: entry.durationMs
    });

    if (!error) {
      return;
    }

    console.error("Supabase audit logging failed; falling back to local log.", error.message);
  }

  await mkdir(dirname(config.auditLogFile), { recursive: true });
  await appendFile(config.auditLogFile, `${JSON.stringify(entry)}\n`, "utf8");
  console.error(`[audit] ${entry.toolName} ${entry.success ? "success" : "failure"} ${entry.durationMs}ms`);
}
