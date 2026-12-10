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
};

export const ui = { en, sr };

export type Lang = keyof typeof ui;
