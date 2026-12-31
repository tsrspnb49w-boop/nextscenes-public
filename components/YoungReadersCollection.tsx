import Image from "next/image";
import Link from "next/link";
import { publicPublishedBooks, type PublicBookLocale } from "@/app/lib/seoPublishedBooks";
import styles from "./YoungReadersCollection.module.css";
import cinemaStyles from "./LiteraryTrailer.module.css";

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
      const isAdja = book.id.startsWith("ugo-adja-");
      const isBirthdays = book.id.startsWith("ugo-birthdays-");
      const hasPreview = book.id.startsWith("ugo-dog-");
      const hasButterflyPreview = book.id.startsWith("ugo-butterfly-");
      const hasAwaPreview = book.id.startsWith("ugo-awa-");
      return <article key={book.id} className={styles.family}>
        <div className={styles.story}>
          <Link href={book.href} className={styles.coverLink}><Image src={book.cover} alt={book.title} width={180} height={180} sizes="180px" className={styles.cover}/></Link>
          <h2>{isAdja ? (fr ? "Ugo et son amie Adja" : "Ugo and Her Friend, Adja") : book.title}</h2>
          <p className={styles.language}>{fr ? (book.bookLanguage === "en" ? "Livre jeunesse · Anglais" : "Livre jeunesse · Français") : "Storybook · English"}</p>
          <p className={isAdja || isBirthdays ? `${styles.summary} ${styles.adjaSummary}` : styles.summary}>{isAdja ? (fr ? "Une histoire de football, d’amitié et de fair-play, qui célèbre l’honnêteté et le respect." : "A football story about friendship, honesty, responsibility and respect for others.") : isBirthdays ? (fr ? "Deux anniversaires, une journée de partage, d’amitié et de générosité." : "Two birthdays, one day of friendship, kindness and generosity.") : book.summary}</p>
          <div className={styles.actions}>
            <div className={cinemaStyles.cardActions}>
              <Link className="ns-btn ns-btn-primary" href={book.href}>{fr ? "Découvrir le livre" : "Discover the book"} →</Link>
              {isAdja && <Link className={cinemaStyles.trailerLink} href={book.href + "#literary-cinema"}>▶ {fr ? "Voir la bande-annonce" : "Watch trailer"}</Link>}
            </div>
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
          </> : isAdja ? <>
            {/* Approved bilingual 20-page public previews only. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={appUrl + "/young-readers/ugo-adja-" + locale + "/cover.webp?v=adja-v1-20261221"} alt={fr ? "Ugo et son amie Adja — Cahier de lecture et d’activités" : "Ugo and Her Friend, Adja — Reading and Activity Workbook"} width={136} height={176} loading="lazy" className={styles.workbookArt}/>
            <p>{fr ? "Première édition française · 7–10 ans" : "English First Edition · Ages 7–10"}</p>
            <a className="ns-btn ns-btn-primary" href={appUrl + "/reader-view?lang=" + locale + "&youngReaders=ugo-adja-" + locale}>{fr ? "Ouvrir le cahier en français" : "Open English workbook preview"} →</a>
            <a className={styles.editionLink} href={appUrl + "/reader-view?lang=" + (fr ? "en" : "fr") + "&youngReaders=ugo-adja-" + (fr ? "en" : "fr")}>{fr ? "Voir le cahier en anglais" : "View French workbook"} →</a>
          </> : isBirthdays ? <>
            <span className={styles.status}>{fr ? "Non encore disponible" : "Not yet available"}</span>
            <p>{fr ? "Les cahiers seront annoncés lorsqu’ils seront prêts." : "Companion workbooks will be announced when ready."}</p>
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
    <details id="certificate-conditions" className="ns-card" style={{marginTop:24}}>
      <summary id="certificate-conditions-title" className="ns-h2" style={{cursor:"pointer",display:"list-item",margin:0,lineHeight:1.4}}>{fr ? "Conditions d’obtention du certificat" : "Certificate eligibility and conditions"}</summary>
      <div style={{marginTop:16}}>
      <p className="ns-p"><strong>{fr ? "La lecture est ouverte à tous ; le certificat se mérite." : "Reading is open to everyone; certification must be earned."}</strong></p>
      <p className="ns-p">{fr ? "Le certificat officiel NextScenes est réservé aux enfants qui ont terminé le programme complet de lecture et d’activités de quatre semaines. La consultation de l’aperçu public ne suffit pas." : "The official NextScenes certificate is reserved for children who have completed the full four-week reading and activity programme. Reading the public preview alone does not qualify."}</p>
      <p className="ns-p">{fr ? "Avant toute délivrance, un parent, un enseignant ou un responsable de club de lecture inscrit et habilité devra confirmer que l’enfant :" : "Before a certificate can be issued, a registered and authorised parent, teacher or reading club facilitator must confirm that the child:"}</p>
      <ul className="ns-p" style={{paddingInlineStart:24}}>
        <li>{fr ? "a lu ou écouté le livre dans son intégralité ;" : "has read or listened to the entire book;"}</li>
        <li>{fr ? "a terminé les quatre semaines d’activités du cahier ;" : "has completed all four weeks of workbook activities;"}</li>
        <li>{fr ? "a participé aux discussions et aux activités prévues ;" : "has participated in the required discussions and activities;"}</li>
        <li>{fr ? "a démontré une compréhension satisfaisante des enseignements de l’histoire." : "has demonstrated a satisfactory understanding of the story’s lessons."}</li>
      </ul>
      <p className="ns-p">{fr ? "Les modèles publics et les certificats vierges figurant dans les aperçus ne constituent pas des certificats officiels valides. Les certificats officiels ne seront pas proposés en téléchargement libre." : "Public samples and blank certificates shown in previews are not valid official certificates. Official certificates will not be available as unrestricted downloads."}</p>
      <p className="ns-p">{fr ? "Le dispositif de délivrance contrôlée est en préparation. Chaque certificat officiel sera personnalisé et portera un numéro unique permettant de vérifier son authenticité sans divulguer publiquement les données personnelles de l’enfant. Aucun compte enfant ne sera requis." : "Controlled certificate issuance is in preparation. Each official certificate will be personalised and carry a unique number for authenticity verification without publicly disclosing the child’s personal information. No child account will be required."}</p>
      </div>
    </details>
    <section className="ns-card" style={{marginTop:24}}><h2 className="ns-h2">{fr ? "Pour les parents et les enseignants" : "For parents and teachers"}</h2><p className="ns-p">{fr ? "Utilisez un cahier séparé pour les activités. Les discussions doivent être encadrées par un adulte de confiance. Encouragez les enfants à expliquer leurs idées avec leurs propres mots." : "Use a separate notebook for activities. Discussions must be guided by a trusted adult. Encourage children to explain their ideas in their own words."}</p></section>
  </div>;
}
