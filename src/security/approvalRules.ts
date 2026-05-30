export const approvalRequiredActions = [
  "delete content",
  "change user access",
  "change billing or license status",
  "lock any customer out of an app",
  "send external emails",
  "modify production settings",
  "initiate production deployments",
  "change security policies",
  "change API keys, secrets, or auth settings"
];

export function requiresHumanApproval(actionSummary: string): boolean {
  const normalized = actionSummary.toLowerCase();
  return approvalRequiredActions.some((action) => normalized.includes(action));
}
