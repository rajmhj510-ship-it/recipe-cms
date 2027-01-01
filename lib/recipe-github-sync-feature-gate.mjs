export function isRecipeGitHubSyncEnabled(
  environment: NodeJS.ProcessEnv = process.env,
): boolean {
  return environment.RECIPE_GITHUB_SYNC_ENABLED === "true";
}
