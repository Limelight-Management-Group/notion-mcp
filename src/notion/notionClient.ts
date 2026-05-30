import { Client } from "@notionhq/client";
import { requireEnv } from "../config.js";

let notionClient: Client | undefined;

export function getNotionClient(): Client {
  notionClient ??= new Client({ auth: requireEnv("notionToken", "Notion API access") });
  return notionClient;
}
