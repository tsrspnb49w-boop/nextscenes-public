import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/app/seo";
import { publicPublishedBooks, publishedBookSearchDescription } from "@/app/lib/seoPublishedBooks";
import { SeoPublishedBookProfile } from "@/components/SeoPublishedBookPages";

type Props = { params: Promise<{ slug: string }> };

function findBook(slug: string) {
  return publicPublishedBooks.en.find((item) => item.href === "/books/" + slug);
}

export function generateStaticParams() {
  return publicPublishedBooks.en.map((book) => ({ slug: book.href.split("/").pop()! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = findBook(slug);
  if (!book) return { title: "Book not found | NextScenes", robots: { index: false } };
  return buildMetadata({
    title: book.title + " by " + book.author + " | " + (book.readingGuide?.category || "Published Book") + " | NextScenes",
    description: publishedBookSearchDescription(book),
    path: book.href,
    image: book.id === "ugo-adja-en" ? "/literary-cinema/ugo-adja-en.jpg" : book.cover,
    languages: { en: book.href, fr: book.alternateHref },
  });
}

export default async function PublishedBookDetailPage({ params }: Props) {
  const { slug } = await params;
  const book = findBook(slug);
  if (!book) notFound();
  return <SeoPublishedBookProfile book={book} />;
}
