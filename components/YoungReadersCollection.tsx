import Image from "next/image";
import Link from "next/link";
import { publicPublishedBooks, type PublicBookLocale } from "@/app/lib/seoPublishedBooks";
import styles from "./YoungReadersCollection.module.css";

const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://app.nextscenes.org").replace(/\/+$/, "");
export function ugoWorkbookHref(locale: PublicBookLocale) {
  return appUrl + "/reader-view?lang=" + locale + "&youngReaders=ugo-pet-dog-" + locale;
}
export function ugoWorkbookCover(locale: PublicBookLocale) {
  return appUrl + (locale === "fr" ? "/young-readers/ugo-pet-dog-fr/cover.webp" : "/young-readers/ugo-pet-dog-en/page-01.webp");
}

export default function YoungReadersCollection({locale}: {locale: PublicBookLocale}) {
  const fr = locale === "fr";
  const books = publicPublishedBooks[locale].filter(book => book.id.startsWith("ugo-"));
  return <div className="ns-page ns-compact" lang={locale}>
    <h1 className="ns-h1">{fr ? "Collection Jeunes Lecteurs" : "Young Readers Collection"}</h1>
    <p className={styles.intro}>{fr ? "Lis une histoire, découvre de nouveaux mots et poursuis ton aventure avec un cahier d’activités. Partage tes idées avec un adulte de confiance." : "Read a story, discover new words and continue your adventure with an activity workbook. Share your ideas with a trusted adult."}</p>
    <div className={styles.grid}>{books.map(book => {
      const hasPreview = book.id.startsWith("ugo-dog-");
      const hasButterflyPreview = book.id.startsWith("ugo-butterfly-");
      const hasAwaPreview = book.id.startsWith("ugo-awa-");
      return <article key={book.id} className={styles.family}>
        <div className={styles.story}>
          <Link href={book.href} className={styles.coverLink}><Image src={book.cover} alt={book.title} width={180} height={180} sizes="180px" className={styles.cover}/></Link>
          <h2>{book.title}</h2>
          <p className={styles.language}>{fr ? "Livre jeunesse · Français" : "Storybook · English"}</p>
          <p className={styles.summary}>{book.summary}</p>
          <div className={styles.actions}>
            <Link className="ns-btn ns-btn-primary" href={book.href}>{fr ? "Découvrir le livre" : "Discover the book"} →</Link>
            <Link className={styles.editionLink} href={book.alternateHref}>{fr ? "Voir l’édition anglaise" : "View French edition"} →</Link>
          </div>
        </div>
        <section className={styles.workbook} aria-label={(fr ? "Cahier d’activités : " : "Companion workbook: ") + book.title}>
          <h3>{fr ? "Cahier de lecture et d’activités" : "Reading and Activity Workbook"}</h3>
          {hasPreview ? <>
            {/* The same authorised public front cover used by the Enhanced Reader. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ugoWorkbookCover(locale)} alt={fr ? "Ugo et son petit chien — Cahier de lecture et d’activités" : "Ugo and Her Pet Dog — Reading and Activity Workbook"} width={136} height={176} loading="lazy" className={styles.workbookArt}/>
            <p>{fr ? "Première édition française · 7–10 ans" : "English First Edition · Ages 7–10"}</p>
            <a className="ns-btn ns-btn-primary" href={ugoWorkbookHref(locale)}>{fr ? "Ouvrir le cahier en français" : "Open English workbook preview"} →</a>
            <a className={styles.editionLink} href={ugoWorkbookHref(fr ? "en" : "fr")}>{fr ? "Voir le cahier en anglais" : "View French workbook"} →</a>
          </> : hasButterflyPreview ? <>
            {/* Both approved workbook previews are available. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={appUrl + (fr ? "/young-readers/ugo-butterfly-fr/cover.webp?v=butterfly-fr-v1-20261215" : "/young-readers/ugo-butterfly-en/cover.webp?v=butterfly-v4-20261214")} alt={fr ? "Ugo et la Femme-Papillon — Cahier de lecture et d’activités" : "Ugo and the Butterfly Woman — Reading and Activity Workbook"} width={136} height={176} loading="lazy" className={styles.workbookArt}/>
            <p>{fr ? "Première édition française · 7–10 ans" : "English First Edition · Ages 7–10"}</p>
            <a className="ns-btn ns-btn-primary" href={appUrl + "/reader-view?lang=" + locale + "&youngReaders=ugo-butterfly-" + locale}>{fr ? "Ouvrir le cahier en français" : "Open English workbook preview"} →</a>
            <a className={styles.editionLink} href={appUrl + "/reader-view?lang=" + (fr ? "en" : "fr") + "&youngReaders=ugo-butterfly-" + (fr ? "en" : "fr")}>{fr ? "Voir le cahier en anglais" : "View French workbook"} →</a>
          </> : hasAwaPreview ? <>
            {/* Both approved Awa workbook previews are available. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={appUrl + "/young-readers/ugo-awa-" + locale + "/cover.webp?v=awa-cert-v1-20261215"} alt={book.title + (fr ? " — Cahier de lecture et d’activités" : " — Reading and Activity Workbook")} width={136} height={176} loading="lazy" className={styles.workbookArt}/>
            <p>{fr ? "Première édition française · 7–10 ans" : "English First Edition · Ages 7–10"}</p>
            <a className="ns-btn ns-btn-primary" href={appUrl + "/reader-view?lang=" + locale + "&youngReaders=ugo-awa-" + locale}>{fr ? "Ouvrir le cahier en français" : "Open English workbook preview"} →</a>
            <a className={styles.editionLink} href={appUrl + "/reader-view?lang=" + (fr ? "en" : "fr") + "&youngReaders=ugo-awa-" + (fr ? "en" : "fr")}>{fr ? "Voir le cahier en anglais" : "View French workbook"} →</a>
          </> : <>
            <div className={styles.provisionalCover} role="img" aria-label={fr ? "Maquette provisoire du cahier, non définitive" : "Provisional workbook cover, not final artwork"}>
              <div className={styles.provisionalBrand}>NextScenes</div>
              <div className={styles.provisionalSeries}>{fr ? "COLLECTION JEUNES LECTEURS" : "YOUNG READERS COLLECTION"}</div>
              <strong>{book.title}</strong>
              <span>{fr ? "Cahier de lecture et d’activités" : "Reading and Activity Workbook"}</span>
              <Image src={book.cover} alt="" width={100} height={100} sizes="100px" className={styles.provisionalArt}/>
              <small>{fr ? "D’après l’histoire de Goddy Oguzie" : "Based on the story by Goddy Oguzie"}</small>
              <div className={styles.provisionalFooter}>{fr ? "MAQUETTE PROVISOIRE" : "PROVISIONAL COVER"}</div>
            </div>
            <span className={styles.status}>{fr ? "Bientôt disponible" : "Coming Soon"}</span>
            <p>{fr ? "Éditions anglaise et française en préparation." : "English and French workbooks in preparation."}</p>
          </>}
        </section>
      </article>;
    })}</div>
    <section className="ns-card" style={{marginTop:24}}><h2 className="ns-h2">{fr ? "Pour les parents et les enseignants" : "For parents and teachers"}</h2><p className="ns-p">{fr ? "Utilisez un cahier séparé pour les activités. Les discussions doivent être encadrées par un adulte de confiance. Encouragez les enfants à expliquer leurs idées avec leurs propres mots." : "Use a separate notebook for activities. Discussions must be guided by a trusted adult. Encourage children to explain their ideas in their own words."}</p></section>
  </div>;
}
