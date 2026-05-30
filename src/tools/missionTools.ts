import { config } from "../config.js";
import { runLoggedTool } from "../logging/toolCallLog.js";
import { missionLogDecisionSchema } from "../schemas/missionSchemas.js";
import { getKnownProjectContext } from "./projectTools.js";
import { notionAppendToPage, notionCreatePage } from "../notion/notionTools.js";

export async function missionLogDecision(input: unknown) {
  const args = missionLogDecisionSchema.parse(input);
  return runLoggedTool(
    "mission_log_decision",
    "safe_write",
    args,
    { requestingAgent: args.requestingAgent, projectName: args.projectName },
    async () => {
      const project = getKnownProjectContext(args.projectName);
      const decisionBody = [
        `Decision: ${args.decisionTitle}`,
        `Project: ${args.projectName}`,
        `Category: ${args.category}`,
        `Date: ${new Date().toISOString()}`,
        "",
        args.decisionDetails
      ].join("\n");

      if (project?.notionPageId) {
        return notionAppendToPage({
          pageId: project.notionPageId,
          content: decisionBody,
          requestingAgent: args.requestingAgent
        });
      }

      return notionCreatePage({
        title: `${args.projectName} Decision Log - ${args.decisionTitle}`,
        content: decisionBody,
        parentPageId: config.notionRootPageId,
        requestingAgent: args.requestingAgent
      });
    }
  );
}
