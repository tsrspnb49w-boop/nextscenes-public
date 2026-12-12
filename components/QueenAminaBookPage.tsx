import Image from "next/image";
import Link from "next/link";
import LiteraryDiscoveryLinks from "./LiteraryDiscoveryLinks";
import { absoluteUrl, buildMetadata } from "@/app/seo";
import { QUEEN_AMINA_FIRST_READS, queenAminaPublicReadingUrl } from "@/app/lib/firstReadsApprovedBooks";
import styles from "./QueenAminaBookPage.module.css";

type Language = "en" | "fr";
const paths = { en: "/first-reads/books/queen-amina", fr: "/fr/first-reads/books/queen-amina" };
const book = QUEEN_AMINA_FIRST_READS;
const copy = {
  en: {
    title: "Queen Amina: Soldier on Horseback by Kola King | First Reads | NextScenes",
    description: "Discover Kola King's African historical novel, Queen Amina: Soldier on Horseback. Read Chapter One and currently authorized installments on NextScenes First Reads.",
    category: "AFRICAN HISTORICAL FICTION · FIRST READS",
    by: "A novel by Kola King",
    hook: "Courage, leadership and the demands of power.",
    introduction: "Discover Queen Amina: Soldier on Horseback, a historical novel by Kola King. Its fictional West African kingdom of Zamanda offers a literary setting in which to reflect on courage and leadership.",
    action: "Read the Book",
    languageNote: "The novel is available to read in English.",
    alternate: "Lire la présentation en français",
    heading: "Discover the novel",
    body: "First Reads invites you into the world of a completed manuscript through its opening chapter and a changing selection of authorized installments. Begin with Chapter One, then explore the currently available readings in the Royal Reader.",
    questionHeading: "A question for readers",
    question: "What does courage demand of those who aspire to lead?",
    authorHeading: "About the author",
    author: "Kola King is the author of Queen Amina: Soldier on Horseback and A Place in the Sun.",
    collection: "Explore First Reads",
    catalogue: "Explore published books",
    policyHeading: "About this reading edition",
    policy: "Chapter One remains available. Only the latest five individually authorized serials are visible as they are released. Later selections may not immediately follow Chapter One. The complete manuscript remains private. Each reading is followed by an evaluation page.",
    final: "Begin your reading journey",
    back: "Return to First Reads"
  },
  fr: {
    title: "Queen Amina: Soldier on Horseback de Kola King | First Reads | NextScenes",
    description: "Découvrez le roman historique africain de Kola King, Queen Amina: Soldier on Horseback. Lisez le premier chapitre et les épisodes autorisés sur NextScenes First Reads. Texte en anglais.",
    category: "ROMAN HISTORIQUE AFRICAIN · FIRST READS",
    by: "Un roman de Kola King",
    hook: "Le courage, le pouvoir et les responsabilités de ceux qui gouvernent.",
    introduction: "Découvrez Queen Amina: Soldier on Horseback, un roman historique de Kola King. Le royaume fictif ouest-africain de Zamanda offre un cadre littéraire propice à une réflexion sur le courage et le pouvoir.",
    action: "Lire le livre",
    languageNote: "Présentation en français. Le texte du roman est en anglais.",
    alternate: "Read the presentation in English",
    heading: "Découvrir le roman",
    body: "First Reads vous invite à découvrir un manuscrit achevé à travers son premier chapitre et une sélection évolutive d'épisodes autorisés. Commencez par le premier chapitre, puis découvrez les lectures disponibles dans notre Édition Royale.",
    questionHeading: "Une question pour les lecteurs",
    question: "Quel courage faut-il à ceux qui aspirent à gouverner ?",
    authorHeading: "À propos de l'auteur",
    author: "Kola King est l'auteur de Queen Amina: Soldier on Horseback et de A Place in the Sun.",
    collection: "Explorer First Reads",
    catalogue: "Découvrir les livres publiés",
    policyHeading: "À propos de cette édition de lecture",
    policy: "Le premier chapitre reste accessible. Seuls les cinq derniers épisodes autorisés individuellement restent visibles au fil des parutions. Les épisodes suivants ne succèdent pas nécessairement au premier chapitre. Le manuscrit complet reste privé. Chaque lecture est suivie d'une page d'évaluation.",
    final: "Commencez votre lecture",
    back: "Retour à First Reads"
  }
} as const;

function isStaging() {
  return process.env.RENDER_SERVICE_ID === "srv-dbi96qjbc2fs73af0i80" ||
    process.env.RENDER_SERVICE_NAME === "nextscenes-public-staging";
}

export function queenAminaMetadata(language: Language) {
  const t = copy[language];
  return buildMetadata({ title: t.title, description: t.description, path: paths[language],
    locale: language, image: book.cover, languages: paths, noIndex: isStaging() });
}

export default function QueenAminaBookPage({ language }: { language: Language }) {
  const t = copy[language];
  const fr = language === "fr";
  const readHref = queenAminaPublicReadingUrl();
  const collectionHref = fr ? "/fr/first-reads/books" : "/first-reads/books";
  const schema = {
    "@context": "https://schema.org", "@type": "Book",
    "@id": absoluteUrl(paths.en + "#book"),
    name: book.title, author: { "@type": "Person", name: book.author },
    url: absoluteUrl(paths.en), image: absoluteUrl(book.cover), genre: "Historical fiction",
    inLanguage: "en", description: copy.en.description
  };
  return (
    <main className={styles.page} lang={language} data-queen-amina-landing="true">
      {!isStaging() && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
      <nav className={styles.crumb}><Link href={collectionHref}>{t.back}</Link><span aria-hidden="true"> / </span><span>{book.title}</span></nav>
      <section className={styles.hero} aria-labelledby="queen-amina-title">
        <div className={styles.coverWrap}>
          <Image src={book.cover} alt={fr ? "Couverture originale de Queen Amina: Soldier on Horseback" : "Original approved cover of Queen Amina: Soldier on Horseback"} width={300} height={450} sizes="(max-width: 680px) 65vw, 300px" className={styles.cover} priority unoptimized />
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t.category}</p>
          <h1 id="queen-amina-title">{book.title}</h1>
          <p className={styles.author}>{t.by}</p>
          <p className={styles.hook}>{t.hook}</p>
          <p>{t.introduction}</p>
          <a className={styles.primary} href={readHref}>{t.action} <span aria-hidden="true">→</span></a>
          <p className={styles.note}>{t.languageNote}</p>
          <Link href={paths[fr ? "en" : "fr"]}>{t.alternate}</Link>
        </div>
      </section>
      <section className={styles.section}><h2>{t.heading}</h2><p>{t.body}</p></section>
      <aside className={styles.question}><h2>{t.questionHeading}</h2><p>{t.question}</p></aside>
      <section className={styles.section}><h2>{t.authorHeading}</h2><p>{t.author}</p><Link href={fr ? "/fr/books" : "/books"}>{t.catalogue}</Link></section>
      <section className={styles.section}><h2>{t.policyHeading}</h2><p>{t.policy}</p><Link href={fr ? "/fr/first-reads/explore" : "/first-reads/explore"}>{t.collection}</Link></section>
      <section className={styles.final}><h2>{t.final}</h2><a className={styles.primary} href={readHref}>{t.action} <span aria-hidden="true">→</span></a></section>
      <LiteraryDiscoveryLinks locale={language} current="queen-amina" />
    </main>
  );
}
