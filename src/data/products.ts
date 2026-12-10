import BellIcon from "@/assets/icons/bell.svg";
import LayoutTemplateIcon from "@/assets/icons/layout-template.svg";
import LayoutGridIcon from "@/assets/icons/layout-grid.svg";

// Our own products, shared by the MegaMenu and the Products page.
// They are sections of /products, not pages: `anchor` is the section id there.
// Names and descriptions live in common.json → megaMenu.products.

type ProductItem = {
  key: "planoraHub" | "whsFrame" | "whsPostsGrid";
  anchor: string;
  icon: typeof BellIcon;
  badge: "SAAS" | "THEME" | "PLUGIN";
};

export const products = [
  { key: "planoraHub", anchor: "planora-hub", icon: BellIcon, badge: "SAAS" },
  { key: "whsFrame", anchor: "whs-frame", icon: LayoutTemplateIcon, badge: "THEME" },
  { key: "whsPostsGrid", anchor: "whs-posts-grid", icon: LayoutGridIcon, badge: "PLUGIN" },
] as const satisfies readonly ProductItem[];
