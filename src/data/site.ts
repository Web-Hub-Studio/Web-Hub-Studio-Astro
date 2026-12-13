import type { Lang } from "@/i18n/ui";

// Business data that is not UI copy: contact details, links, social profiles.
// Values copied from ../frontend/src/locales/*/translationContactInfo.json and SocialMedia.tsx.
export const site = {
  name: "Web Hub Studio",
  email: "info@webhubstudio.com",
  phone: {
    display: "+1 647 323 9043",
    href: "tel:+16473239043",
  },
  // Each language shows the office of its market.
  location: {
    en: {
      label: "Burlington, ON, Canada",
      mapUrl: "https://maps.app.goo.gl/UCyvB38apwd4CzjH9",
    },
    sr: {
      label: "Čačak, Srbija",
      mapUrl: "https://maps.app.goo.gl/M9WmJpT8V7mfhPc18",
    },
  } satisfies Record<Lang, { label: string; mapUrl: string }>,
  // Our own SaaS product (old productsData.ts)
  planoraHubUrl: "https://planorahub.com",
  social: {
    facebook: "https://www.facebook.com/webhubstudio",
    instagram: "https://www.instagram.com/web_hub_studio",
    linkedin: "https://www.linkedin.com/in/radojkoradulovic",
  },
} as const;
