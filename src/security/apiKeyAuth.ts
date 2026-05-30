import { config } from "../config.js";

export function assertApiKey(providedApiKey?: string): void {
  if (!config.mcpGatewayApiKey) {
    return;
  }

  if (!providedApiKey || providedApiKey !== config.mcpGatewayApiKey) {
    throw new Error("Invalid MCP Gateway API key.");
  }
}
