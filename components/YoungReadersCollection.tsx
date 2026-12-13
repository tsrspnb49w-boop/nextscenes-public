import Image from "next/image";
import Link from "next/link";
import { publicPublishedBooks, type PublicBookLocale } from "@/app/lib/seoPublishedBooks";

const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "https://app.nextscenes.org").replace(/\/+$/, "");
export function ugoWorkbookHref(locale: PublicBookLocale) {
  return appUrl + "/reader-view?lang=" + locale + "&youngReaders=ugo-pet-dog-en";
}
export default function YoungReadersCollection({locale}: {locale: PublicBookLocale}) {
  const fr = locale === "fr";
  const books = publicPublishedBooks[locale].filter(book => book.id.startsWith("ugo-"));
  return <div className="ns-page ns-compact" lang={locale}>
    <h1 className="ns-h1">{fr ? "Collection Jeunes Lecteurs" : "Young Readers Collection"}</h1>
    <p className="ns-p">{fr ? "Lis, découvre de nouveaux mots et réfléchis aux histoires avec un adulte de confiance." : "Read, discover new words and explore ideas in stories with a trusted adult."}</p>
    <section className="ns-card" aria-labelledby="workbook-title" style={{margin:"20px 0",padding:20}}>
      <h2 className="ns-h2" id="workbook-title">{fr ? "Lire et apprendre avec Ugo" : "Read and learn with Ugo"}</h2>
      <h3 className="ns-h3">Ugo and Her Pet Dog</h3>
      <p className="ns-p">{fr ? "Cahier de lecture et d’activités · Première édition en anglais · 7–10 ans · Aperçu permanent de 20 pages. La version française est en préparation." : "Reading and Activity Workbook · English First Edition · Ages 7–10 · Permanent 20-page preview. French edition in preparation."}</p>
      <p className="ns-p">{fr ? "Utilise un cahier séparé pour les activités. Les discussions doivent être encadrées par un adulte de confiance." : "Use a separate notebook for activities. Discussions must be guided by a trusted adult."}</p>
      <a className="ns-btn ns-btn-primary" href={ugoWorkbookHref(locale)}>{fr ? "Ouvrir l’aperçu en anglais" : "Open English workbook preview"} →</a>
    </section>
    <h2 className="ns-h2">{fr ? "Les histoires d’Ugo" : "Ugo storybooks"}</h2>
    <div className="ns-grid-3">{books.map(book => <article key={book.id} className="ns-card">
      <Link href={book.href}><Image src={book.cover} alt={book.title} width={180} height={220} sizes="145px" style={{width:145,height:190,objectFit:"contain"}} /></Link>
      <h3 className="ns-h3">{book.title}</h3>
      <p className="ns-p">{fr ? "Langue : français" : "Language: English"}</p>
      <p className="ns-p">{book.summary}</p>
      <Link className="ns-btn ns-btn-primary" href={book.href}>{fr ? "Découvrir le livre" : "Discover the book"} →</Link>
      <p className="ns-p"><Link href={book.alternateHref}>{fr ? "Édition anglaise" : "French edition"}</Link></p>
    </article>)}</div>
    <section className="ns-card" style={{marginTop:24}}><h2 className="ns-h2">{fr ? "Pour les parents et les enseignants" : "For parents and teachers"}</h2><p className="ns-p">{fr ? "Accompagnez les enfants dans leur lecture et encouragez-les à expliquer leurs idées avec leurs propres mots. Les autres cahiers sont en préparation." : "Guide children as they read and encourage them to explain their ideas in their own words. Further companion workbooks are in preparation."}</p></section>
  </div>;
}
