import { NextRequest, NextResponse } from "next/server";
import {
  adminSessionCookieOptions,
  COOKIE_NAME,
  createAdminSession,
} from "../../../../lib/admin-auth";
import { checkRateLimit, clearRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  let rateLimit: Awaited<ReturnType<typeof checkRateLimit>>;

  try {
    rateLimit = await checkRateLimit(request, {
      scope: "admin-login",
      maxAttempts: 5,
      windowMs: 10 * 60 * 1000,
    });
  } catch {
    return NextResponse.json(
      { error: "Login temporarily unavailable. Please try again later." },
      {
        status: 503,
        headers: { "Cache-Control": "no-store", "Retry-After": "30" },
      },
    );
  }

  if (rateLimit.limited) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  try {
    const body = await request.json();
    const password = typeof body.password === "string" ? body.password : "";

    if (!process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Login unavailable" },
        { status: 500, headers: { "Cache-Control": "no-store" } },
      );
    }

    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Incorrect password" },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    }

    const session = await createAdminSession();

    if (!session) {
      return NextResponse.json(
        { error: "Login unavailable" },
        { status: 500, headers: { "Cache-Control": "no-store" } },
      );
    }

    try {
      await clearRateLimit(request, "admin-login");
    } catch {
      // A successful login should not fail solely because counter cleanup failed.
    }

    const response = NextResponse.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } },
    );

    response.cookies.set(COOKIE_NAME, session, adminSessionCookieOptions);
    return response;
  } catch {
    return NextResponse.json(
      { error: "Login failed" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
