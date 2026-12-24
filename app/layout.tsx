
import type { Metadata } from "next";
import "./globals.css";

import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import { PreferencesProvider } from "@/components/Preferences";

const baseUrl = "https://www.zalatech.net";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: { default: "ZALATECH Congo | Solutions numériques à Brazzaville", template: "%s | ZALATECH Congo" },

  description:
    "Basée à Brazzaville, ZALATECH accompagne entreprises et institutions en data, intelligence artificielle, logiciels métier, cybersécurité, Cloud, blockchain et formation.",
  keywords: ["ZALATECH", "développement logiciel", "intelligence artificielle", "data", "cybersécurité", "Cloud", "Blockchain", "formation numérique", "Brazzaville", "Congo"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },

  applicationName: "Zala Tech",

  alternates: {
    canonical: "/",
  },

  // Favicon : icône carrée affichée dans l'onglet du navigateur,
  // les favoris et (via Google) à côté du nom du site dans les résultats.
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon.png", type: "image/png", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/faviconcarre.png", sizes: "512x512", type: "image/png" },
    ],
  },

  openGraph: {
    title: "ZALATECH Congo | Ingénierie numérique à Brazzaville",
    description:
      "Data, IA, logiciels métier, cybersécurité, Cloud, blockchain et formation pour les entreprises et institutions.",
    url: baseUrl,
    siteName: "ZALATECH Congo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zala Tech - Solutions informatiques",
      },
    ],
    locale: "fr_CG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "ZALATECH Congo | Ingénierie numérique à Brazzaville",
    description: "Data, IA, logiciels métier, cybersécurité, Cloud, blockchain et formation pour les entreprises et institutions.",
    images: ["/og-image.jpg"],
  },
};

// Données structurées : indiquent à Google le NOM du site affiché
// à côté du favicon dans les résultats de recherche.
const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ZALATECH Congo",
  alternateName: ["ZALATECH", "Zala Tech Brazzaville"],
  url: baseUrl,
  inLanguage: ["fr-CG", "en"],
};
const organizationSchema = { "@context": "https://schema.org", "@type": "Organization", name: "ZALATECH Congo", alternateName: "ZALATECH", url: baseUrl, logo: `${baseUrl}/LogoZALATECH.png`, email: "contact@zalatech.net", telephone: "+242064426075", address: { "@type": "PostalAddress", addressLocality: "Brazzaville", addressCountry: "CG" } };

const initTheme = `
(function() {
  try {
    var theme = localStorage.getItem("zala-theme");

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    var lang = localStorage.getItem("zala-lang") || "fr";
    document.documentElement.lang = lang;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />

      </head>

      <body className="font-body antialiased bg-page text-ink overflow-x-hidden">
        <PreferencesProvider>
          {children}
          <FloatingWhatsapp />
        </PreferencesProvider>
      </body>
    </html>
  );
}
