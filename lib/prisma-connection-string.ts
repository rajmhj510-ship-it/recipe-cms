export function resolvePrismaConnectionString(
  environment: NodeJS.ProcessEnv = process.env,
): string {
  const rawConnectionString = [
    environment.DATABASE_URL,
    environment.POSTGRES_PRISMA_URL,
    environment.POSTGRES_URL,
  ].find((value) => typeof value === "string" && value.trim().length > 0);

  if (!rawConnectionString) {
    throw new Error(
      "Missing database connection string. Set DATABASE_URL or a supported Neon POSTGRES_* connection variable.",
    );
  }

  // Keep pg-connection-string security semantics explicit and avoid the
  // deprecation warning emitted for legacy sslmode aliases.
  return rawConnectionString.replace(
    /([?&]sslmode=)(prefer|require|verify-ca)(?=(&|$))/i,
    "$1verify-full",
  );
}
