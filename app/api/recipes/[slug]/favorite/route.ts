import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "../../../../../lib/prisma";
import { COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME)?.value;

  if (!(await verifyAdminSession(session))) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 },
    );
  }

  const { slug } = await params;

  // Toggle in one database statement so concurrent requests cannot
  // overwrite each other's read-then-write result.
  const updatedRecipes = await prisma.$queryRaw<Array<{ favorite: boolean }>>`
    UPDATE "Recipe"
    SET "favorite" = NOT "favorite"
    WHERE "slug" = ${slug}
    RETURNING "favorite"
  `;

  const updatedRecipe = updatedRecipes[0];

  if (!updatedRecipe) {
    return NextResponse.json(
      { error: "Recipe not found" },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    { favorite: updatedRecipe.favorite },
    { headers: { "Cache-Control": "no-store" } },
  );
}
