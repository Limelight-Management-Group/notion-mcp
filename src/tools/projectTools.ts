import { runLoggedTool } from "../logging/toolCallLog.js";
import { projectGetContextSchema } from "../schemas/projectSchemas.js";
import type { ProjectContext } from "../types/index.js";

const projectContexts: ProjectContext[] = [
  {
    projectName: "Example App",
    status: "planned",
    summary: "Template application context. Replace this with your own app or workspace metadata.",
    currentMission: "Demonstrate how a Notion-backed MCP server can expose safe project context.",
    currentBlockers: []
  }
];

export async function projectListApps(input: { requestingAgent?: string } = {}) {
  return runLoggedTool("project_list_apps", "read", input, { requestingAgent: input.requestingAgent }, async () => ({
    apps: projectContexts.map((project) => project.projectName)
  }));
}

export async function projectGetContext(input: unknown) {
  const args = projectGetContextSchema.parse(input);
  return runLoggedTool(
    "project_get_context",
    "read",
    args,
    { requestingAgent: args.requestingAgent, projectName: args.projectName },
    async () => {
      const match = projectContexts.find((project) => project.projectName.toLowerCase() === args.projectName.toLowerCase());
      if (!match) {
        throw new Error(`Unknown project: ${args.projectName}. Configure src/tools/projectTools.ts for your workspace.`);
      }
      return match;
    }
  );
}

export function getKnownProjectContext(projectName: string): ProjectContext | undefined {
  return projectContexts.find((project) => project.projectName.toLowerCase() === projectName.toLowerCase());
}
