import DidieBookPage from "@/components/DidieBookPage";
import { buildMetadata } from "@/app/seo";
import { LiteraryJsonLd } from "@/components/LiteraryJsonLd";
import { didieGraph } from "@/app/lib/literaryStructuredData";

export const metadata = buildMetadata({
  title: "The Story of Didie by Goddy Oguzie | Historical Novel | NextScenes",
  description: "Discover The Story of Didie, Goddy Oguzie's historical novel of love, tradition, injustice and destiny across generations. English edition on Amazon.",
  path: "/books/didie",
  image: "/images/books/didie/approved-front.webp",
  languages: { en: "/books/didie", fr: "/fr/books/didie" },
});

export default function DidieEnglishPage() {
  return (
    <>
      <LiteraryJsonLd data={didieGraph("en")} />
      <DidieBookPage language="en" />
    </>
  );
}
