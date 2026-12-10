export type Video = {
  id: "becomePerformer" | "useApp" | "presentation";
  src: string;
  poster: string;
  captions: { src: string; srcLang: string; label: string };
};

export const VIDEOS: readonly Video[] = [];

export function videoTitleKey(id: Video["id"]): string {
  return `home.videos.items.${id}.title`;
}
