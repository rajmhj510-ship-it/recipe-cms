import cookbookImageManifest from "@/content/cookbook/image-manifest.json";

export type CookbookImage = {
  src: string;
  name: string;
  category: string;
};

export function getCookbookImages(): CookbookImage[] {
  return cookbookImageManifest;
}
