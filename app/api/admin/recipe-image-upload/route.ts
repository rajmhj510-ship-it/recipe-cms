import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";

const ALLOWED_CONTENT_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 8 * 1024 * 1024;
const VALID_PATH = /^recipe-images\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp)$/;

async function isAdminRequest(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME)?.value;
  return verifyAdminSession(session);
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json(
      { error: "Please sign in as an administrator to upload images." },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "Image uploads are not configured yet. Add the Vercel Blob token." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const body = (await request.json()) as HandleUploadBody;
    const response = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!(await isAdminRequest())) {
          throw new Error("Administrator authentication required.");
        }

        if (!VALID_PATH.test(pathname)) {
          throw new Error("Invalid image file name.");
        }

        return {
          allowedContentTypes: ALLOWED_CONTENT_TYPES,
          maximumSizeInBytes: MAX_FILE_SIZE,
          addRandomSuffix: true,
        };
      },
    });

    return NextResponse.json(response, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "Image upload could not be authorized. Check the file and try again." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }
}
