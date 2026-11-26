
import type { Metadata } from "next";
import "./globals.css";

import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import { PreferencesProvider } from "@/components/Preferences";

const baseUrl = "https://zalatech.net";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: "Zala Tech | Solutions Informatiques & Technologies",

  description:
    "Zala Tech accompagne les entreprises dans leur transformation numérique grâce à des solutions informatiques modernes, sécurisées et évolutives.",

  applicationName: "Zala Tech",

  alternates: {
    canonical: "/",
  },

  // Favicon : icône carrée affichée dans l'onglet du navigateur,
  // les favoris et (via Google) à côté du nom du site dans les résultats.
  icons: {
    icon: [{ url: "/faviconcarre.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/faviconcarre.png",
    apple: "/faviconcarre.png",
  },

  openGraph: {
    title: "Zala Tech | Solutions Informatiques & Technologies",
    description:
      "Des solutions technologiques modernes pour construire, sécuriser et faire évoluer votre activité.",
    url: baseUrl,
    siteName: "Zala Tech",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zala Tech - Solutions informatiques",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Zala Tech | Solutions Informatiques",
    description:
      "Des solutions technologiques modernes, sécurisées et évolutives.",
    images: ["/og-image.jpg"],
  },
};

// Données structurées : indiquent à Google le NOM du site affiché
// à côté du favicon dans les résultats de recherche.
const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Zala Tech",
  alternateName: ["ZalaTech", "Zala Tech Congo"],
  url: baseUrl,
};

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

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;700&family=Poppins:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="font-body antialiased bg-page text-ink transition-colors duration-300 overflow-x-hidden">
        <PreferencesProvider>
          {children}
          <FloatingWhatsapp />
        </PreferencesProvider>
      </body>
    </html>
  );
}
