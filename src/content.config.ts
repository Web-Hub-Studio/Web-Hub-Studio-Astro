// Content collections (Astro docs: Guides → Content collections).
// Each collection = a loader (where the data lives) + a Zod schema (its shape).
// Astro checks every entry against the schema at build time and generates the
// TypeScript types, so getCollection("projects") is fully typed.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Text that exists in both languages: { "en": "...", "sr": "..." }
const localized = z.object({ en: z.string(), sr: z.string() });

// Portfolio projects: one JSON file per project in src/content/projects/.
// The file name becomes the entry id (e.g. "planora-hub").
const projects = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/projects" }),
  // `image` is Astro's helper: it imports the file (path relative to the JSON)
  // so it can go straight into <Image src={...} />.
  schema: ({ image }) =>
    z.object({
      // Position on the Home page (1, 2, 3...). Leave it out to keep a project off Home.
      featured: z.number().int().positive().optional(),
      url: z.url(), // the live website
      image: image(), // card picture (desktop + phone composite)
      // Plain desktop capture, 1280x800 (16/10), for the browser window in the
      // Home Process section. Optional: only projects shown there need it.
      screenshot: image().optional(),
      // Phone capture, 9/10 (390x433 at 2x), for the same window on phones,
      // where the window turns almost square so the scenes fit.
      screenshotMobile: image().optional(),
      // Whole phone screen at 2x: a 390x844 capture with 32px added on top in the
      // colors of the site (status bar, room for the camera). For PhoneFrame.
      // One per language; a site in one language uses the same file twice.
      screenshotPhone: z.object({ en: image(), sr: image() }).optional(),
      title: localized,
      summary: localized, // one sentence for cards
      alt: localized,
      tags: z.object({ en: z.array(z.string()), sr: z.array(z.string()) }),
    }),
});

export const collections = { projects };
