import type { MetadataRoute } from "next";

const baseUrl = "https://www.zalatech.net";
const serviceSlugs = ["donnees-intelligence-decisionnelle", "intelligence-artificielle", "developpement-logiciel-systemes", "cybersecurite", "infrastructures-cloud", "blockchain-web3-cryptomonnaies", "formation"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...serviceSlugs.map((slug) => ({ url: `${baseUrl}/services/${slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
