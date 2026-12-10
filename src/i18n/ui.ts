import enCommon from "./locales/en/common.json";
import srCommon from "./locales/sr/common.json";
import enSeo from "./locales/en/seo.json";
import srSeo from "./locales/sr/seo.json";
import enNotFound from "./locales/en/notFound.json";
import srNotFound from "./locales/sr/notFound.json";
import enHome from "./locales/en/home.json";
import srHome from "./locales/sr/home.json";

export const defaultLang = "en";

const en = {
  common: enCommon,
  seo: enSeo,
  notFound: enNotFound,
  home: enHome,
};

// SR must have exactly the same keys as EN — a missing key fails `astro check`.
const sr: typeof en = {
  common: srCommon,
  seo: srSeo,
  notFound: srNotFound,
  home: srHome,
};

export const ui = { en, sr };

export type Lang = keyof typeof ui;
