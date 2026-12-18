function memberAuthDisabled() {
  return Response.json(
    { error: "Member authentication is disabled. Use the admin login for site management." },
    { status: 404, headers: { "Cache-Control": "no-store" } },
  );
}

export const GET = memberAuthDisabled;
export const POST = memberAuthDisabled;
export const PUT = memberAuthDisabled;
export const PATCH = memberAuthDisabled;
export const DELETE = memberAuthDisabled;
