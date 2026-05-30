import { runLoggedTool } from "../logging/toolCallLog.js";
import { codexGeneratePromptSchema } from "../schemas/codexSchemas.js";
import { getKnownProjectContext } from "./projectTools.js";

export async function codexGeneratePrompt(input: unknown) {
  const args = codexGeneratePromptSchema.parse(input);
  return runLoggedTool(
    "codex_generate_prompt",
    "read",
    args,
    { requestingAgent: args.requestingAgent, projectName: args.projectName },
    async () => {
      const project = getKnownProjectContext(args.projectName);
      if (!project) {
        throw new Error(`Unknown project: ${args.projectName}`);
      }

      const constraints = args.constraints.length
        ? args.constraints.map((constraint) => `- ${constraint}`).join("\n")
        : "- Preserve the existing architecture.\n- Keep implementation scoped and verifiable.\n- Do not implement restricted actions.";

      return {
        prompt: [
          `# Codex Prompt: ${project.projectName}`,
          "",
          `Project context: ${project.summary}`,
          project.currentMission ? `Current mission: ${project.currentMission}` : undefined,
          project.currentBlockers.length ? `Current blockers: ${project.currentBlockers.join(", ")}` : "Current blockers: none recorded.",
          "",
          `Goal: ${args.goal}`,
          "",
          "Constraints:",
          constraints,
          "",
          "Implementation expectations:",
          "- Read the existing codebase before making changes.",
          "- Keep changes modular and production-minded.",
          "- Add or update focused verification for the changed behavior.",
          "- Do not perform destructive, production-changing, billing, auth, license, or external email actions without explicit human approval.",
          "- Summarize changed files and verification results when complete."
        ]
          .filter(Boolean)
          .join("\n")
      };
    }
  );
}
