import { serializeLiteraryGraph } from "@/app/lib/literaryStructuredData";
export function LiteraryJsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeLiteraryGraph(data) }} />;
}
