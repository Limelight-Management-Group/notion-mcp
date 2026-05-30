#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
CONFIG_DIR="${CODEX_HOME:-$HOME/.codex}"
CONFIG_FILE="$CONFIG_DIR/config.toml"
SERVER_NAME="${1:-notion_mcp}"

mkdir -p "$CONFIG_DIR"
touch "$CONFIG_FILE"

node - "$CONFIG_FILE" "$REPO_DIR" "$SERVER_NAME" <<'NODE'
const fs = require("fs");

const [configFile, repoDir, serverName] = process.argv.slice(2);
const command = `${repoDir}/scripts/run-mcp.sh`;
let text = fs.readFileSync(configFile, "utf8");
const header = `[mcp_servers.${serverName}]`;
const block = `${header}
command = "${command}"
args = []
cwd = "${repoDir}"
startup_timeout_sec = 120
`;

const start = text.indexOf(header);
if (start === -1) {
  text = text.trimEnd() + `${text.trim() ? "\n\n" : ""}${block}`;
} else {
  const next = text.indexOf("\n[mcp_servers.", start + header.length);
  const end = next === -1 ? text.length : next;
  text = text.slice(0, start) + block + text.slice(end).replace(/^\n+/, "\n");
}

fs.writeFileSync(configFile, text);
NODE

echo "Registered $SERVER_NAME in $CONFIG_FILE"
echo "Run: codex mcp list"
