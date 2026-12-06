import type { Lang } from "./ui";

// One entry per page: its URL slug in each language. Empty slug = locale home.
export const slugs = {
  home: { en: "", sr: "" },
  services: { en: "services", sr: "usluge" },
  projects: { en: "projects", sr: "projekti" },
  blog: { en: "blog", sr: "blog" },
  contact: { en: "contact", sr: "kontakt" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageId = keyof typeof slugs;

// Builds the localized path without a trailing slash: /en, /sr/usluge.
export function getPath(pageId: PageId, lang: Lang): string {
  const slug = slugs[pageId][lang];
  return slug ? `/${lang}/${slug}` : `/${lang}`;
}
