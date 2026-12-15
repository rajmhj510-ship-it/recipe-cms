/* eslint-disable @next/next/no-img-element -- Native img elements are required by ImageResponse for generated social images. */
import { ImageResponse } from "next/og";
import { prisma } from "../../../../lib/prisma";

export const runtime = "nodejs";
export const alt = "Recipe social post";
export const contentType = "image/png";
export const size = { width: 1080, height: 1080 };

async function loadImageDataUrl(url: string): Promise<string | null> {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;

    const contentType = response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
    if (!contentType || !["image/png", "image/jpeg", "image/webp"].includes(contentType)) {
      return null;
    }

    const bytes = await response.arrayBuffer();
    if (bytes.byteLength === 0) return null;
    return `data:${contentType};base64,${Buffer.from(bytes).toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = await prisma.recipe.findUnique({
    where: { slug },
    select: { title: true, description: true, image: true, prepTime: true, cookTime: true, category: { select: { name: true } } },
  });

  if (!recipe) {
    return new ImageResponse(
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff7ed", color: "#111827", fontSize: 56, fontWeight: 700 }}>
        Recipe not found
      </div>,
      size,
    );
  }

  const totalTime =
    recipe.prepTime !== null && recipe.cookTime !== null
      ? recipe.prepTime + recipe.cookTime
      : recipe.prepTime ?? recipe.cookTime;

  // Fetch image bytes and embed a validated data URL. ImageResponse cannot
  // reliably infer image formats from every deployment's asset response.
  let imageData: string | null = null;
  if (recipe.image) {
    try {
      const resolvedImageUrl = new URL(recipe.image, request.url);
      if (resolvedImageUrl.protocol === "http:" || resolvedImageUrl.protocol === "https:") {
        imageData = await loadImageDataUrl(resolvedImageUrl.toString());
      }
    } catch {
      // Omit malformed or unavailable image references.
    }
  }

  const logoData = await loadImageDataUrl(new URL("/logo.png", request.url).toString());

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", position: "relative", background: "#fff7ed", color: "#111827", fontFamily: "Arial" }}>
      {imageData ? (
        <img src={imageData} alt={recipe.title} width="1080" height="1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      ) : null}
      <div style={{ position: "absolute", inset: 0, display: "flex", background: "rgba(0,0,0,0.42)" }} />
      <div style={{ position: "absolute", left: 72, right: 72, bottom: 72, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
          {logoData ? <img src={logoData} alt="Recipe CMS logo" width="72" height="72" style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 18 }} /> : null}
          {recipe.category ? <div style={{ display: "flex", color: "white", fontSize: 26, fontWeight: 600 }}>{recipe.category.name}</div> : null}
        </div>
        <div style={{ display: "flex", color: "white", fontSize: 66, lineHeight: 1.05, fontWeight: 800, maxWidth: 900 }}>{recipe.title}</div>
        {recipe.description ? <div style={{ display: "flex", marginTop: 20, color: "rgba(255,255,255,0.9)", fontSize: 28, lineHeight: 1.2, maxWidth: 850 }}>{recipe.description}</div> : null}
        {totalTime !== null ? <div style={{ display: "flex", marginTop: 22, color: "white", fontSize: 26, fontWeight: 600 }}>⏱ {totalTime} min</div> : null}
      </div>
    </div>,
    size,
  );
}
