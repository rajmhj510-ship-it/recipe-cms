import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, clearRateLimit } from "@/lib/rate-limit";

const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export async function POST(request: Request) {
  let rateLimit: Awaited<ReturnType<typeof checkRateLimit>>;

  try {
    rateLimit = await checkRateLimit(request, {
      scope: "subscribe",
      maxAttempts: 10,
      windowMs: 10 * 60 * 1000,
    });
  } catch {
    return NextResponse.json(
      { error: "Subscriptions temporarily unavailable. Please try again later." },
      {
        status: 503,
        headers: { "Cache-Control": "no-store", "Retry-After": "30" },
      },
    );
  }

  if (rateLimit.limited) {
    return NextResponse.json(
      { error: "Too many subscription attempts. Please try again later." },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 415, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const body = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const rawEmail = "email" in body && typeof body.email === "string" ? body.email : "";
    const email = rawEmail.trim().toLowerCase();

    if (email.length > 254 || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    await prisma.subscriber.create({
      data: { email },
    });

    try {
      await clearRateLimit(request, "subscribe");
    } catch {
      // Subscription success must not depend on counter cleanup.
    }

    return NextResponse.json(
      { message: "Thanks for subscribing!" },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error: unknown) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "This email is already subscribed." },
        { status: 409, headers: { "Cache-Control": "no-store" } },
      );
    }

    console.error("Subscription error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
