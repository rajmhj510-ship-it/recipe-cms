import { getAuth } from "@/lib/auth/server";
import { isBlockedMemberSignupRequest, isMemberSignupEnabled } from "@/lib/auth/signup";
import { createNeonAuth } from "@neon/auth/next/server";

type AuthHandlers = ReturnType<ReturnType<typeof createNeonAuth>["handler"]>;
type AuthContext = Parameters<AuthHandlers["GET"]>[1];
type AuthMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

async function handle(method: AuthMethod, request: Request, context: AuthContext) {
  const requestPath = new URL(request.url).pathname;
  const isEmailSignup = method === "POST" && requestPath.endsWith("/sign-up/email");
  if (isEmailSignup && !isMemberSignupEnabled()) {
    return Response.json(
      { error: "Member registration is not enabled for this deployment." },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const handlers = getAuth().handler();
    return await handlers[method](request, context);
  } catch (error) {
    console.error("Neon Auth request failed:", error);
    return Response.json(
      { error: "Authentication is not configured for this deployment." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export const GET = (request: Request, context: AuthContext) => handle("GET", request, context);
export const POST = (request: Request, context: AuthContext) => handle("POST", request, context);
export const PUT = (request: Request, context: AuthContext) => handle("PUT", request, context);
export const PATCH = (request: Request, context: AuthContext) => handle("PATCH", request, context);
export const DELETE = (request: Request, context: AuthContext) => handle("DELETE", request, context);
