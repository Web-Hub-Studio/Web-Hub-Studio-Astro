import type { PageId } from "@/i18n/slugs";
import PenToolIcon from "@/assets/icons/pen-tool.svg";
import CodeIcon from "@/assets/icons/code.svg";
import SearchIcon from "@/assets/icons/search.svg";
import ServerIcon from "@/assets/icons/server.svg";
import BotIcon from "@/assets/icons/bot.svg";
import GraduationCapIcon from "@/assets/icons/graduation-cap.svg";

// Service list shared by the MegaMenu, the mobile accordion, the Footer and
// the Services page. Names and descriptions live in the translation files;
// links are built with getPath(pageId, lang).

type ServiceItem = {
  pageId: PageId;
  icon: typeof PenToolIcon;
};

// Two lists, the way the menu shows them (two columns).
// Need all six? Use [...webServices, ...aiServices].
export const webServices = [
  { pageId: "webDesign", icon: PenToolIcon },
  { pageId: "webDevelopment", icon: CodeIcon },
  { pageId: "seoOptimization", icon: SearchIcon },
  { pageId: "webHosting", icon: ServerIcon },
] as const satisfies readonly ServiceItem[];

export const aiServices = [
  { pageId: "aiAutomation", icon: BotIcon },
  { pageId: "aiWebsiteCoaching", icon: GraduationCapIcon },
] as const satisfies readonly ServiceItem[];
