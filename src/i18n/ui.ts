import enCommon from "./locales/en/common.json";
import srCommon from "./locales/sr/common.json";
import enSeo from "./locales/en/seo.json";
import srSeo from "./locales/sr/seo.json";

export const defaultLang = "en";

const en = {
  common: enCommon,
  seo: enSeo,
};

// SR must have exactly the same keys as EN — a missing key fails `astro check`.
const sr: typeof en = {
  common: srCommon,
  seo: srSeo,
};

export const ui = { en, sr };

export type Lang = keyof typeof ui;
