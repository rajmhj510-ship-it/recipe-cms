export function isMemberAuthConfigured() {
  return Boolean(
    process.env.NEON_AUTH_BASE_URL &&
      process.env.NEON_AUTH_COOKIE_SECRET &&
      process.env.NEON_AUTH_COOKIE_SECRET.length >= 32,
  );
}

export function isMemberSignupEnabled() {
  const configured = process.env.NEON_AUTH_SIGNUP_ENABLED;

  if (configured === "true") return true;
  if (configured === "false") return false;

  // Keep local and preview sign-up convenient, but fail closed in production.
  return process.env.VERCEL_ENV !== "production";
}
