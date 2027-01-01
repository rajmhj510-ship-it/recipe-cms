export function isRecipeGitHubSyncEnabled(environment = process.env) {
  return environment.RECIPE_GITHUB_SYNC_ENABLED === "true";
}
