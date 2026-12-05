import enCommon from "./locales/en/common.json";
import srCommon from "./locales/sr/common.json";

export const defaultLang = "en";

const en = {
  common: enCommon,
};

// SR must have exactly the same keys as EN — a missing key fails `astro check`.
const sr: typeof en = {
  common: srCommon,
};

export const ui = { en, sr };

export type Lang = keyof typeof ui;