import { getAuth } from "@/lib/auth/server";
import type { NextRequest } from "next/server";

type AuthHandler = (request: NextRequest) => Promise<Response>;

async function handle(method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE", request: NextRequest) {
  try {
    const handlers = getAuth().handler();
    return await (handlers[method] as AuthHandler)(request);
  } catch (error) {
    console.error("Neon Auth request failed:", error);
    return Response.json(
      { error: "Authentication is not configured for this deployment." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export const GET = (request: NextRequest) => handle("GET", request);
export const POST = (request: NextRequest) => handle("POST", request);
export const PUT = (request: NextRequest) => handle("PUT", request);
export const PATCH = (request: NextRequest) => handle("PATCH", request);
export const DELETE = (request: NextRequest) => handle("DELETE", request);
