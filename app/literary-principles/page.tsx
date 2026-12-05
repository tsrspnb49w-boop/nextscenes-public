import { buildMetadata } from "@/app/seo";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Literary Principles | NextScenes",
  description: "Creative freedom, literary responsibility and respectful expression on NextScenes.",
  path: "/literary-principles",
  languages: { en: "/literary-principles", fr: "/fr/principes-litteraires" },
});

export default function LiteraryPrinciplesPage() {
  return (
    <main className="ns-page ns-compact">
      <h1 className="ns-h1">Literary Principles</h1>
      <p className="ns-subtitle">Your imagination remains yours. Your choice of expression remains your responsibility.</p>
      <section className="ns-section ns-paper" style={{ marginTop: 18 }}>
        <h2 className="ns-h2">Creative freedom and responsibility</h2>
        <p className="ns-p">NextScenes encourages responsible, respectful and meaningful literary expression without compromising creative freedom. Literature can explore difficult subjects, injustice, conflict and human weakness with honesty and dignity.</p>
        <h2 className="ns-h2">Respect for the written word</h2>
        <p className="ns-p">We encourage writers to consider whether the same idea can be conveyed with respect without losing its literary impact. We value thoughtful criticism, fair collaboration and the intellectual growth of readers and writers.</p>
        <h2 className="ns-h2">Guidance, not automatic judgement</h2>
        <p className="ns-p">Literary Guidance in editable Novel/Story scenes and proposals is a limited, browser-local check for selected terms. Its advisory does not judge context, alter your manuscript or prevent draft saving. A clear result is not a guarantee of suitability for publication.</p>
        <p className="ns-p">These principles explain our literary approach. Existing platform rules and publication requirements remain applicable.</p>
        <p className="ns-p"><Link href="/faq#literary-guidance">How Literary Guidance works (FAQ)</Link></p>
      </section>
    </main>
  );
}
