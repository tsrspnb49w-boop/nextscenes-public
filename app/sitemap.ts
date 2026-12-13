import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/seo";
import { publicPublishedBooks } from "@/app/lib/seoPublishedBooks";

const routes = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/fr", priority: 1.0, changeFrequency: "weekly" },
  { path: "/young-readers", priority: 0.8, changeFrequency: "monthly" },
  { path: "/fr/jeunes-lecteurs", priority: 0.8, changeFrequency: "monthly" },
  { path: "/books/didie", priority: 0.85, changeFrequency: "monthly" },
  { path: "/fr/books/didie", priority: 0.85, changeFrequency: "monthly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/fr/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" },
  { path: "/fr/how-it-works", priority: 0.9, changeFrequency: "monthly" },
  { path: "/first-reads/explore", priority: 0.65, changeFrequency: "monthly" },
  { path: "/fr/first-reads/explore", priority: 0.65, changeFrequency: "monthly" },
  { path: "/first-reads/books", priority: 0.65, changeFrequency: "weekly" },
  { path: "/fr/first-reads/books", priority: 0.65, changeFrequency: "weekly" },
  { path: "/first-reads/books/queen-amina", priority: 0.8, changeFrequency: "weekly" },
  { path: "/fr/first-reads/books/queen-amina", priority: 0.8, changeFrequency: "weekly" },
  { path: "/writers", priority: 0.85, changeFrequency: "monthly" },
  { path: "/fr/auteurs", priority: 0.85, changeFrequency: "monthly" },
  { path: "/clubs", priority: 0.8, changeFrequency: "monthly" },
  { path: "/fr/clubs", priority: 0.8, changeFrequency: "monthly" },
  { path: "/safety", priority: 0.85, changeFrequency: "monthly" },
  { path: "/fr/safety", priority: 0.85, changeFrequency: "monthly" },
  { path: "/partners", priority: 0.75, changeFrequency: "monthly" },
  { path: "/fr/partners", priority: 0.75, changeFrequency: "monthly" },
  { path: "/mystery250", priority: 0.8, changeFrequency: "weekly" },
  { path: "/fr/mystery250", priority: 0.8, changeFrequency: "weekly" },
  { path: "/ai-principles", priority: 0.65, changeFrequency: "monthly" },
  { path: "/fr/principes-ia", priority: 0.65, changeFrequency: "monthly" },
  { path: "/founding-writers-pilot", priority: 0.65, changeFrequency: "monthly" },
  { path: "/fr/pilote-auteurs-fondateurs", priority: 0.65, changeFrequency: "monthly" },
  { path: "/publication-benefit-sharing", priority: 0.55, changeFrequency: "yearly" },
  { path: "/fr/publication-partage-benefices", priority: 0.55, changeFrequency: "yearly" },
  { path: "/writer-rights", priority: 0.55, changeFrequency: "yearly" },
  { path: "/fr/droits-des-auteurs", priority: 0.55, changeFrequency: "yearly" },
  { path: "/contributor-policy", priority: 0.55, changeFrequency: "yearly" },
  { path: "/fr/politique-contributeurs", priority: 0.55, changeFrequency: "yearly" },
  { path: "/illustration-upload-policy", priority: 0.55, changeFrequency: "yearly" },
  { path: "/fr/politique-illustrations-televersements", priority: 0.55, changeFrequency: "yearly" },
  { path: "/plain-language-terms", priority: 0.55, changeFrequency: "yearly" },
  { path: "/fr/conditions-simples", priority: 0.55, changeFrequency: "yearly" },
  { path: "/literary-principles", priority: 0.6, changeFrequency: "monthly" },
  { path: "/fr/principes-litteraires", priority: 0.6, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/fr/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/publishing-services", priority: 0.75, changeFrequency: "monthly" },
  { path: "/fr/services-edition", priority: 0.75, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.55, changeFrequency: "monthly" },
  { path: "/fr/contact", priority: 0.55, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.35, changeFrequency: "yearly" },
  { path: "/fr/privacy", priority: 0.35, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.35, changeFrequency: "yearly" },
  { path: "/fr/terms", priority: 0.35, changeFrequency: "yearly" },
  { path: "/data-deletion", priority: 0.3, changeFrequency: "yearly" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const existingPages = routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  const publishedBookPages = [
    ...publicPublishedBooks.en,
    ...publicPublishedBooks.fr,
  ].map((book) => ({
    url: `${SITE_URL}${book.href}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [
    ...existingPages,
    { url: `${SITE_URL}/books`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/fr/books`, changeFrequency: "monthly", priority: 0.85 },
    ...publishedBookPages,
  ];
}
