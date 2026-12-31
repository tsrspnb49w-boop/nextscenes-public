import Link from "next/link";
import Image from "next/image";
import { publicPublishedBooks, type PublicBookLocale } from "@/app/lib/seoPublishedBooks";

type LiteraryLink = { href: string; title: string; note: string; cover?: string };
type Props = { locale: PublicBookLocale; current: string };

// Explicit editorial groups, using only existing public catalogue and First Reads pages.
export function getLiteraryLinks(locale: PublicBookLocale, current: string): LiteraryLink[] {
  const fr = locale === "fr";
  const prefix = fr ? "/fr" : "";
  const books = publicPublishedBooks[locale];
  const catalogue = { href: prefix + "/books", title: fr ? "Voir tous les livres publiés" : "Browse all published books", note: fr ? "Couvertures et fiches des romans, livres jeunesse (dont la série Ugo) et réflexions" : "Covers and individual pages for novels, children’s books (including Ugo) and reflections" };
  const firstReads = { href: prefix + "/first-reads/explore", title: fr ? "Premières lectures" : "First Reads", note: fr ? "Chapitres et extraits autorisés" : "Author-approved chapters and excerpts" };
  const queen = { href: prefix + "/first-reads/books/queen-amina", title: "Queen Amina: Soldier on Horseback", cover: "/images/first-reads/queen-amina-front-hd.webp", note: fr ? "Kola King · Premières lectures, texte en anglais" : "Kola King · First Reads, English text" };
  const didie = { href: prefix + "/books/didie", title: "The Story of Didie", cover: "/images/books/didie/approved-front.webp", note: fr ? "Goddy Oguzie · Roman historique en anglais" : "Goddy Oguzie · Historical fiction in English" };
  const fromCatalogue = (id: string): LiteraryLink[] => books.filter(book => book.id === id + "-" + locale).map(book => ({ href: book.href, title: book.title, cover: book.cover, note: book.author + " · " + (fr ? "Livre publié" : "Published book") }));
  let links: LiteraryLink[];
  if (current === "catalogue") {
    links = [queen, firstReads];
  } else if (current === "first-reads") {
    links = [didie, ...fromCatalogue("a-place-in-the-sun"), catalogue];
  } else if (current.startsWith("ugo-")) {
    links = ["ugo-butterfly", "ugo-dog", "ugo-awa", "ugo-adja", "ugo-birthdays"].filter(id => id !== current).flatMap(fromCatalogue);
    links.push(catalogue);
  } else if (["didie", "a-place-in-the-sun", "queen-amina"].includes(current)) {
    links = [didie, ...fromCatalogue("a-place-in-the-sun"), queen].filter(link => link.href !== (current === "queen-amina" ? queen.href : prefix + "/books/" + current));
    links.push(current === "queen-amina" ? catalogue : firstReads);
    if (current === "didie") links.push(catalogue);
  } else if (current === "tarllus" || current === "wayfarer") {
    links = [...fromCatalogue(current === "tarllus" ? "wayfarer" : "tarllus"), didie, catalogue];
  } else {
    return [];
  }
  return links;
}

// The collection pages already contain their own author invitations.
export function getLiteraryWriterHref(locale: PublicBookLocale, current: string): string | null {
  if (current === "catalogue" || current === "first-reads" || !getLiteraryLinks(locale, current).length) return null;
  return locale === "fr" ? "/fr/auteurs" : "/writers";
}

export default function LiteraryDiscoveryLinks({ locale, current }: Props) {
  const fr = locale === "fr";
  const links = getLiteraryLinks(locale, current);
  if (!links.length) return null;
  const writerHref = getLiteraryWriterHref(locale, current);
  return (
    <section data-literary-discovery="v1" aria-label={fr ? "Poursuivre votre découverte littéraire" : "Continue your literary discovery"}
      style={{ maxWidth: 900, margin: "24px auto", padding: "20px", boxSizing: "border-box", border: "1px solid #d5e3da", borderRadius: 12, background: "#f7faf7", color: "#18392b" }}>
      <h2 style={{ fontFamily: "Georgia, serif", fontSize: 20, margin: "0 0 12px", color: "#123d2c" }}>{fr ? "À découvrir également" : "Continue discovering books"}</h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))", gap: 14 }}>
        {links.map(link => (
          <li key={link.href} style={{ minWidth: 0, display: "flex", alignItems: "flex-start", gap: 10 }}>
            {link.cover && <Image src={link.cover} alt="" width={44} height={62} sizes="44px" loading="lazy" style={{ width: 44, height: 62, flexShrink: 0, objectFit: "contain", borderRadius: 3 }} />}
            <div style={{ minWidth: 0 }}>
              <Link href={link.href} style={{ color: "#0b6246", fontWeight: 650, textDecoration: "underline", textUnderlineOffset: 3 }}>{link.title}</Link>
              <span style={{ display: "block", marginTop: 4, fontSize: 14, lineHeight: 1.45 }}>{link.note}</span>
            </div>
          </li>
        ))}
      </ul>
      {writerHref && (
        <p style={{ margin: "18px 0 0", paddingTop: 14, borderTop: "1px solid #d5e3da", fontSize: 14, lineHeight: 1.55 }}>
          {fr ? "Vous avez une histoire à raconter ? " : "Have a story of your own? "}
          <Link href={writerHref} style={{ color: "#0b6246", fontWeight: 650, textDecoration: "underline", textUnderlineOffset: 3 }}>
            {fr ? "Découvrez l’espace d’écriture NextScenes." : "Discover the NextScenes writing workspace."}
          </Link>
        </p>
      )}
    </section>
  );
}
