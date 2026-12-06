export type GalleryPhoto = { src: string; thumb: string; width: number; height: number };
export type GalleryPost = { code: string; url: string; title: string; caption: string; photos: GalleryPhoto[] };
export const GALLERY_POSTS: GalleryPost[] = [];
