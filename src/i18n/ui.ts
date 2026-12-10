import enCommon from "./locales/en/common.json";
import srCommon from "./locales/sr/common.json";
import enSeo from "./locales/en/seo.json";
import srSeo from "./locales/sr/seo.json";
import enNotFound from "./locales/en/notFound.json";
import srNotFound from "./locales/sr/notFound.json";
import enHome from "./locales/en/home.json";
import srHome from "./locales/sr/home.json";
import enServices from "./locales/en/services.json";
import srServices from "./locales/sr/services.json";
import enBlog from "./locales/en/blog.json";
import srBlog from "./locales/sr/blog.json";
import enContact from "./locales/en/contact.json";
import srContact from "./locales/sr/contact.json";
import enProjects from "./locales/en/projects.json";
import srProjects from "./locales/sr/projects.json";
import enProducts from "./locales/en/products.json";
import srProducts from "./locales/sr/products.json";
import enWebDesign from "./locales/en/webDesign.json";
import srWebDesign from "./locales/sr/webDesign.json";
import enWebDevelopment from "./locales/en/webDevelopment.json";
import srWebDevelopment from "./locales/sr/webDevelopment.json";
import enSeoOptimization from "./locales/en/seoOptimization.json";
import srSeoOptimization from "./locales/sr/seoOptimization.json";
import enWebHosting from "./locales/en/webHosting.json";
import srWebHosting from "./locales/sr/webHosting.json";
import enAiAutomation from "./locales/en/aiAutomation.json";
import srAiAutomation from "./locales/sr/aiAutomation.json";
import enAiWebsiteCoaching from "./locales/en/aiWebsiteCoaching.json";
import srAiWebsiteCoaching from "./locales/sr/aiWebsiteCoaching.json";

export const defaultLang = "en";

const en = {
  common: enCommon,
  seo: enSeo,
  notFound: enNotFound,
  home: enHome,
  services: enServices,
  blog: enBlog,
  contact: enContact,
  projects: enProjects,
  products: enProducts,
  webDesign: enWebDesign,
  webDevelopment: enWebDevelopment,
  seoOptimization: enSeoOptimization,
  webHosting: enWebHosting,
  aiAutomation: enAiAutomation,
  aiWebsiteCoaching: enAiWebsiteCoaching,
};

// SR must have exactly the same keys as EN — a missing key fails `astro check`.
const sr: typeof en = {
  common: srCommon,
  seo: srSeo,
  notFound: srNotFound,
  home: srHome,
  services: srServices,
  blog: srBlog,
  contact: srContact,
  projects: srProjects,
  products: srProducts,
  webDesign: srWebDesign,
  webDevelopment: srWebDevelopment,
  seoOptimization: srSeoOptimization,
  webHosting: srWebHosting,
  aiAutomation: srAiAutomation,
  aiWebsiteCoaching: srAiWebsiteCoaching,
};

export const ui = { en, sr };

export type Lang = keyof typeof ui;
