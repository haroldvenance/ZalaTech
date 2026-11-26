
/**
 * ZALA TECH
 * Central brand and contact configuration.
 */

export const WHATSAPP_NUMBER = "242064426075";

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const PHONE_DISPLAY = "+242 06 442 60 75";

export const EMAIL = "zalatechentreprise@gmail.com";

export const SECONDARY_EMAIL = "venanceharold@gmail.com";

/**
 * Main navigation
 * Keep section IDs synchronized with the page components.
 */

export const NAV_LINKS = [
  { key: "services", href: "#services" },
  { key: "expertise", href: "#expertise" },
  { key: "work", href: "#realisations" },
  { key: "about", href: "#a-propos" },
  { key: "contact", href: "#contact" },
] as const;

/**
 * Brand identity
 */

export const BRAND = {
  name: "Zala Tech",
  domain: "zalatech.net",
  website: "https://zalatech.net",
  colors: {
    navy: "#0B1033",
    violet: "#5B3FE4",
    blue: "#2F6BFF",
    orange: "#FF7A3D",
    white: "#FFFFFF",
  },
} as const;
