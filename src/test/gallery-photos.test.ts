import { describe, expect, it } from "vitest";
import { GALLERY_POSTS } from "@/data/gallery-photos";

describe("photo gallery", () => {
  it("contains all 49 Instagram photo posts without duplicates", () => {
    expect(GALLERY_POSTS).toHaveLength(49);
    expect(new Set(GALLERY_POSTS.map((post) => post.code)).size).toBe(49);
  });

  it("includes all 328 album photos, each with a thumbnail", () => {
    const photos = GALLERY_POSTS.flatMap((post) => post.photos);
    expect(photos).toHaveLength(328);
    for (const photo of photos) {
      expect(photo.src).not.toBe("");
      expect(photo.thumb).not.toBe("");
    }
    expect(GALLERY_POSTS.every((post) => post.photos.length > 0)).toBe(true);
  });
});
