// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      // Body text
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'], // variable font: one file covers all weights
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'], // latin-ext: č ć š ž đ for the sr pages
    },
    {
      // Headings
      provider: fontProviders.fontsource(),
      name: 'Space Grotesk',
      cssVariable: '--font-space-grotesk',
      weights: ['300 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
    },
  ],
});
