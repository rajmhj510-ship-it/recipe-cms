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

  // Allow convenient sign-up only in local development and Vercel Preview.
  // Unknown or production runtimes stay closed unless explicitly opted in.
  return process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
}

/**
 * Social sign-in can create a first-time account in Better Auth. When member
 * registration is closed, block that entry point as well as every sign-up
 * endpoint so OAuth cannot bypass the application-level registration gate.
 */
export function isBlockedMemberSignupRequest(method: string, pathname: string) {
  if (method.toUpperCase() !== "POST") return false;
  const authPath = pathname.replace(/\\/+$/, "");
  return /\\/sign-up(?:\\/|$)/.test(authPath) || authPath.endsWith("/sign-in/social");
}
