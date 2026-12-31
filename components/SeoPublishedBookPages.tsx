import Image from "next/image";
import LiteraryTrailer from "./LiteraryTrailer";
import cinemaStyles from "./LiteraryTrailer.module.css";
import APlaceInTheSunBookPage from "./APlaceInTheSunBookPage";
import Link from "next/link";
import LiteraryDiscoveryLinks from "./LiteraryDiscoveryLinks";
import { ugoWorkbookHref } from "./YoungReadersCollection";
import { LiteraryJsonLd } from "@/components/LiteraryJsonLd";
import { publishedBookGraph, publishedCatalogueGraph } from "@/app/lib/literaryStructuredData";
import {
  publicPublishedBooks,
  type PublicBook,
  type PublicBookLocale,
} from "@/app/lib/seoPublishedBooks";

export function SeoPublishedBooksIndex({ locale }: { locale: PublicBookLocale }) {
  const fr = locale === "fr";
  const didieHref = fr ? "/fr/books/didie" : "/books/didie";
  const books = publicPublishedBooks[locale];
  return (
    <div className="ns-page ns-compact" lang={locale}>
      <LiteraryJsonLd data={publishedCatalogueGraph(locale)} />
      <h1 className="ns-h1" style={{ fontSize: "clamp(25px, 3vw, 30px)" }}>{fr ? "Livres publiés" : "Published books"}</h1>
      <p className="ns-p">
        {fr
          ? "Découvrez des romans, des histoires pour enfants et des réflexions sur la vie, notamment des œuvres de Goddy Oguzie et de Kola King. La langue de chaque livre est clairement indiquée."
          : "Discover novels, children's stories and reflections on life, including works by Goddy Oguzie and Kola King. The language of each book is clearly identified."}
      </p>
      <p className="ns-p"><Link href="#children-books" style={{ fontWeight: 700, textDecoration: "underline", textUnderlineOffset: 3 }}>{fr ? "Découvrir les livres jeunesse de la série Ugo" : "Explore the Ugo children’s books"} →</Link></p>
      <div className="ns-grid-3">
        <article className="ns-card">
          <Link href={didieHref} aria-label={fr ? "Découvrir The Story of Didie" : "Discover The Story of Didie"}>
            <Image src="/images/books/didie/approved-front.webp" alt="The Story of Didie book cover" width={180} height={270} sizes="145px" priority style={{ width: 145, height: 218, objectFit: "cover" }} />
          </Link>
          <h2 className="ns-h3"><Link href={didieHref} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>The Story of Didie</Link></h2>
          <p className="ns-p">{fr
            ? "Roman historique sur l’amour, la tradition et la justice dans le Nigeria du début du XXe siècle. Édition publiée en anglais uniquement."
            : "An English-language historical novel about love, tradition and justice in early twentieth-century Nigeria."}</p>
          <p className="ns-p">{fr ? "Auteur : Goddy Oguzie · Langue : anglais" : "Author: Goddy Oguzie · Language: English"}</p>
          <Link className={cinemaStyles.textLink} href={didieHref}>{fr ? "Découvrir le livre" : "Discover the book"}</Link>
        </article>
        {books.map((book, index) => (
          <article key={book.id} id={book.id.startsWith("ugo-butterfly-") ? "children-books" : undefined} style={book.id.startsWith("ugo-butterfly-") ? { scrollMarginTop: 150 } : undefined} className="ns-card">
            <Link href={book.href} aria-label={(fr ? "Découvrir " : "Discover ") + book.title}>
              <Image src={book.cover} alt={book.title + " book cover"} width={180} height={(book.id === "ugo-dog-en" || book.id.startsWith("ugo-adja-") || book.id.startsWith("ugo-birthdays-")) ? 180 : 250} sizes="145px" loading={index < 2 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} style={{ width: 145, height: 202, objectFit: (book.id === "ugo-dog-en" || book.id.startsWith("ugo-adja-") || book.id.startsWith("ugo-birthdays-")) ? "contain" : "cover" }} />
            </Link>
            <h2 className="ns-h3"><Link href={book.href} style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>{book.title}</Link></h2>
            {book.readingGuide && <p className="ns-p" style={{ fontSize: 13, fontWeight: 650, color: "#386c51" }}>{book.readingGuide.category}</p>}
            <p className="ns-p">{book.summary}</p>
            <p className="ns-p">{fr ? "Auteur : " : "Author: "}{book.author} · {fr ? "Langue : " : "Language: "}{(book.bookLanguage || book.language) === "fr" ? (fr ? "français" : "French") : (fr ? "anglais" : "English")}</p>
            <div className={cinemaStyles.cardActions}>
              <Link className={cinemaStyles.textLink} href={book.href}>{fr ? "Découvrir le livre" : "Discover the book"}</Link>
              {(book.id === "ugo-adja-en" || book.id === "ugo-adja-fr") && <Link className={cinemaStyles.trailerLink} href={book.href + "#literary-cinema"}>▶ {fr ? "Voir la bande-annonce" : "Watch trailer"}</Link>}
            </div>
          </article>
        ))}
      </div>
      <LiteraryDiscoveryLinks locale={locale} current="catalogue" />
      <p className="ns-p">
        {fr ? "Vous écrivez également ? " : "Writing a book of your own? "}
        <Link className={cinemaStyles.textLink} href={fr ? "/fr/auteurs" : "/writers"}>
          {fr ? "Découvrez l’espace d’écriture NextScenes." : "Discover the NextScenes writing workspace."}
        </Link>
      </p>
    </div>
  );
}

export function SeoPublishedBookProfile({ book }: { book: PublicBook }) {
  const fr = book.language === "fr";
  const bookData = publishedBookGraph(book);
  if (book.id.startsWith("a-place-in-the-sun")) {
    return (
      <>
        <LiteraryJsonLd data={bookData} />
        <APlaceInTheSunBookPage book={book} />
      </>
    );
  }
  return (
    <div className="ns-page ns-compact" lang={book.language}>
      <LiteraryJsonLd data={bookData} />
      <p className="ns-p"><Link className={cinemaStyles.textLink} href={fr ? "/fr/books" : "/books"}>{fr ? "Livres publiés" : "Published books"}</Link></p>
      <h1 className="ns-h1" style={{ fontSize: "clamp(25px, 3vw, 30px)" }}>{book.title}</h1>
      {(book.id === "ugo-adja-en" || book.id === "ugo-adja-fr") && <LiteraryTrailer locale={book.language} />}
      <div className="ns-grid-3">
        <div className="ns-card">
          <Image
            src={book.cover}
            alt={book.title + " cover"}
            width={300}
            height={(book.id === "ugo-dog-en" || book.id.startsWith("ugo-adja-") || book.id.startsWith("ugo-birthdays-")) ? 300 : 420}
            sizes="(max-width: 640px) 75vw, 300px"
            priority
            style={{ width: "100%", height: "auto", maxWidth: 300, borderRadius: 7, margin: "0 auto" }}
          />
        </div>
        <div className="ns-card" style={{ gridColumn: "span 2" }}>
          <h2 className="ns-h2">{fr ? "À propos du livre" : "About the book"}</h2>
          <p className="ns-p">{book.summary}</p>
          <p className="ns-p">{fr ? "Auteur" : "Author"} : <strong>{book.author}</strong></p>
          <p className="ns-p">
            {fr ? "Langue du livre : " : "Book language: "}
            {(book.bookLanguage || book.language) === "fr"
              ? (fr ? "français" : "French")
              : (fr ? "anglais" : "English")}
          </p>
          {book.format ? <p className="ns-p">{fr ? "Format" : "Format"} : {book.format}</p> : null}
          {book.pages ? <p className="ns-p">{fr ? "Nombre de pages" : "Pages"} : {book.pages}</p> : null}
          {book.isbn ? <p className="ns-p">ISBN : {book.isbn}</p> : null}
          {book.overview?.length ? (
            <section aria-label={fr ? "L’histoire" : "The story"}>
              <h3 className="ns-h3">{fr ? "L’histoire" : "The story"}</h3>
              {book.overview.map((paragraph, index) => (
                <p key={index} className="ns-p">{paragraph}</p>
              ))}
            </section>
          ) : null}
          <p className="ns-p">{fr ? "Thèmes" : "Themes"} : {book.themes}</p>
          {book.authorBio ? (
            <section aria-label={fr ? "À propos de l’auteur" : "About the author"}>
              <h3 className="ns-h3">{fr ? "À propos de l’auteur" : "About the author"}</h3>
              <p className="ns-p">{book.authorBio}</p>
            </section>
          ) : null}
          <div id={book.id.startsWith("ugo-adja-") ? "discover-adja-book" : undefined} className="ns-actions" style={{ justifyContent: "flex-start", ...(book.id.startsWith("ugo-adja-") ? { scrollMarginTop: 150 } : {}) }}>
            <a className="ns-btn ns-btn-primary" href={book.amazonSearchUrl} target="_blank" rel="noopener noreferrer">
              {(book.id.startsWith("a-place-in-the-sun") || book.id.startsWith("ugo-adja-") || book.id.startsWith("ugo-birthdays-"))
                ? (fr ? "Voir le livre sur Amazon" : "View paperback on Amazon")
                : (fr ? "Acheter le livre broché sur Amazon" : "Buy paperback on Amazon")}
            </a>
          </div>
          {book.id.startsWith("ugo-dog-") && <section className="ns-card" style={{marginTop:20,padding:16}}><h3 className="ns-h3">{fr ? "Lire et apprendre avec Ugo" : "Read and learn with Ugo"}</h3><p className="ns-p">{fr ? "Découvrez le cahier de lecture et d’activités en français, pour les enfants de 7 à 10 ans." : "Discover the companion reading and activity workbook in English, for ages 7–10."}</p><a className="ns-btn ns-btn-primary" href={ugoWorkbookHref(book.language)}>{fr ? "Ouvrir le cahier en français" : "Open English workbook preview"} →</a><p className="ns-p"><Link className={cinemaStyles.textLink} href={fr ? "/fr/jeunes-lecteurs" : "/young-readers"}>{fr ? "Collection Jeunes Lecteurs" : "Young Readers Collection"}</Link></p></section>}
          {book.id.startsWith("ugo-adja-") && <p className="ns-p">{fr ? "Les deux cahiers de lecture et d’activités sont disponibles en aperçu." : "Both companion reading and activity workbooks are available to preview."} <Link className={cinemaStyles.textLink} href={fr ? "/fr/jeunes-lecteurs" : "/young-readers"}>{fr ? "Collection Jeunes Lecteurs" : "Young Readers Collection"}</Link></p>}
          {book.id.startsWith("ugo-birthdays-") && <p className="ns-p">{fr ? "Cahiers d’activités non encore disponibles." : "Companion workbooks are not yet available."} <Link className={cinemaStyles.textLink} href={fr ? "/fr/jeunes-lecteurs" : "/young-readers"}>{fr ? "Collection Jeunes Lecteurs" : "Young Readers Collection"}</Link></p>}
          <p className="ns-p" style={{ marginTop: 16 }}>
            <Link className={cinemaStyles.textLink} href={book.alternateHref}>
              {book.bookLanguage === "en" && book.id.startsWith("a-place-in-the-sun")
                ? (fr ? "Lire cette présentation en anglais" : "Read this presentation in French")
                : (fr ? "Voir l’édition en anglais" : "View the French edition")}
            </Link>
          </p>
          <p className="ns-p">
            <Link className={cinemaStyles.textLink} href={fr ? "/fr/books" : "/books"}>{fr ? "Tous les livres publiés" : "Browse all published books"}</Link>
          </p>
        </div>
      </div>
      {book.readingGuide && (
        <section aria-labelledby="reading-guide-title" className="ns-card" style={{ maxWidth: 900, margin: "24px auto", padding: 20, boxSizing: "border-box" }}>
          <h2 id="reading-guide-title" className="ns-h2" style={{ fontSize: 20, marginTop: 0 }}>{fr ? "Pistes de lecture et de réflexion" : "Reading and discussion guide"}</h2>
          <p className="ns-p">{book.readingGuide.introduction}</p>
          <h3 className="ns-h3">{fr ? "Questions pour échanger" : "Questions for discussion"}</h3>
          <ul className="ns-list">
            {book.readingGuide.questions.map(question => <li key={question}>{question}</li>)}
          </ul>
        </section>
      )}
      <LiteraryDiscoveryLinks locale={book.language} current={book.id.replace(/-(en|fr)$/, "")} />
    </div>
  );
}
