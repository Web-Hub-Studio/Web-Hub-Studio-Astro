import type { Lang } from "./ui";

// One entry per page: its URL slug in each language. Empty slug = locale home.
export const slugs = {
  home: { en: "", sr: "" },
  services: { en: "services", sr: "usluge" },
  webDesign: { en: "services/web-design", sr: "usluge/web-dizajn" },
  webDevelopment: { en: "services/web-development", sr: "usluge/izrada-web-sajtova" },
  seoOptimization: { en: "services/seo-optimization", sr: "usluge/seo-optimizacija" },
  webHosting: { en: "services/web-hosting", sr: "usluge/web-hosting" },
  aiAutomation: { en: "services/ai-automation", sr: "usluge/ai-automatizacija" },
  aiWebsiteCoaching: { en: "services/ai-website-coaching", sr: "usluge/ai-obuka-za-izradu-sajta" },
  products: { en: "products", sr: "proizvodi" },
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
