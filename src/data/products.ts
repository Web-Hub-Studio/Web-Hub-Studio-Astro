import type { ImageMetadata } from "astro";
import type { Lang } from "@/i18n/ui";
import { site } from "@/data/site";
import BellIcon from "@/assets/icons/bell.svg";
import LayoutTemplateIcon from "@/assets/icons/layout-template.svg";
import LayoutGridIcon from "@/assets/icons/layout-grid.svg";
import planoraHubEn from "@/assets/images/products/planora-hub-dashboard-en.webp";
import planoraHubSr from "@/assets/images/products/planora-hub-dashboard-sr.webp";
import whsFrame from "@/assets/images/products/whs-frame-preview.webp";
import whsPostsGrid from "@/assets/images/products/whs-posts-grid-preview.webp";

// Our own products, shared by the MegaMenu and the Products page.
// They are sections of /products, not pages: `anchor` is the section id there.
// Names live in common.json → megaMenu.products, the rest in products.json.

interface ProductItem {
  key: "planoraHub" | "whsFrame" | "whsPostsGrid";
  anchor: string;
  icon: typeof BellIcon;
  badge: "SAAS" | "THEME" | "PLUGIN";
  image: Record<Lang, ImageMetadata>;
  href: string; // main button on the Products page
  demoUrl?: string; // a live site that uses the product
}

const emailHref = `mailto:${site.email}`;
const demoUrl = "https://travelswithdrea.com/"; // uses both the theme and the plugin

export const products: readonly ProductItem[] = [
  {
    key: "planoraHub",
    anchor: "planora-hub",
    icon: BellIcon,
    badge: "SAAS",
    image: { en: planoraHubEn, sr: planoraHubSr },
    // UTM tags so Planora's analytics shows visits that came from this page
    href: `${site.planoraHubUrl}?utm_source=webhubstudio&utm_medium=products_page&utm_campaign=planora_launch`,
  },
  {
    key: "whsFrame",
    anchor: "whs-frame",
    icon: LayoutTemplateIcon,
    badge: "THEME",
    image: { en: whsFrame, sr: whsFrame },
    href: emailHref, // not on WordPress.org yet
    demoUrl,
  },
  {
    key: "whsPostsGrid",
    anchor: "whs-posts-grid",
    icon: LayoutGridIcon,
    badge: "PLUGIN",
    image: { en: whsPostsGrid, sr: whsPostsGrid },
    href: emailHref, // not on WordPress.org yet
    demoUrl,
  },
];
