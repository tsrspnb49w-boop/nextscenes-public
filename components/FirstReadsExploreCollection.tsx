import LiteraryEvaluationPending from "./LiteraryEvaluationPending";
import FirstReadsNewReleaseIcon from "./FirstReadsNewReleaseIcon";
import Image from "next/image";
import Link from "next/link";
import LiteraryDiscoveryLinks from "./LiteraryDiscoveryLinks";
import { QUEEN_AMINA_FIRST_READS, queenAminaPublicReadingUrl, queenAminaPublicStoryId } from "@/app/lib/firstReadsApprovedBooks";
import type { CSSProperties } from "react";

// One bilingual First Reads destination for readers and prospective authors.
// All manuscripts, artwork and exact-version approvals remain within the
// authenticated app, never within the public website.
const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.nextscenes.org").replace(/\/+$/, "");

export default function FirstReadsExploreCollection({ language }: { language: "en" | "fr" }) {
  const fr = language === "fr";
  const home = fr ? "/fr" : "/";
  // Launch-only entry: the app still checks the writer's authentication
  // and server-side ownership. Opening this link never publishes a book.
  const appEntry = APP_URL + "/my-projects?firstReads=1&lang=" + language;
  const register = APP_URL + "/register?intent=writer&lang=" + language;
  const login = APP_URL + "/login?lang=" + language;
  const collection = fr ? "/fr/first-reads/books" : "/first-reads/books";
  const readingUrl = queenAminaPublicReadingUrl(APP_URL);
  const t = fr ? {
    eyebrow: "NEXTSCENES · FIRST READS",
    heading: "Explorer First Reads",
    intro: "Découvrez des livres achevés grâce à leurs premiers chapitres et à des extraits choisis, publiés avec l'accord de leurs auteurs.",
    projectHub: "Entrer dans l’application",
    home: "Retour à l'accueil",
    shelf: "Livres à découvrir",
    bookStatus: "CHAPITRE 1 DISPONIBLE",
    bookSummary: "Par Kola King. Découvrez ce roman historique en anglais dans notre Édition Royale.",
    readBook: "Lire le livre",
    browseBooks: "Voir la collection First Reads",
    authorTitle: "Votre manuscrit est déjà terminé ?",
    authorIntro: "First Reads permet aux auteurs de livres achevés de partager des lectures choisies, tout en conservant leurs droits.",
    steps: [
      ["1", "Créer le livre", "Connectez-vous, ouvrez First Reads depuis le Centre de projets, puis complétez Book Setup."],
      ["2", "Importer le manuscrit", "Dans l’Espace Livre, importez votre fichier Word (.docx), vérifiez les chapitres et enregistrez en privé."],
      ["3", "Vérifier le livre", "Relisez le manuscrit complet, les couvertures, la mise en page et vos droits de publication."],
      ["4", "Autoriser le chapitre 1", "Dans Review, prévisualisez le chapitre entier, confirmez le texte, puis autorisez sa publication."],
      ["5", "Publier un feuilleton à la fois", "Normalement 2 à 3 épisodes par chapitre, autour de 1 200 mots (de préférence 1 000 à 1 500). Prévisualisez chaque épisode et autorisez-le séparément."],
      ["6", "Partager et suivre les réactions", "Partagez le lien public. Le chapitre 1 reste visible ; seuls les cinq derniers épisodes restent accessibles. Arrêtez-vous vers les deux tiers du livre."],
    ],
    rights: "Participation volontaire et non rémunérée, sans vote ni proposition de scène. Le manuscrit reste privé ; seuls les éléments expressément autorisés sont publics. L'auteur garde ses droits.",
    readerTitle: "Pour les lecteurs",
    readerNote: "Chapitre 1 → évaluation → page de transition → derniers épisodes autorisés, chacun suivi de son évaluation. Les épisodes suivants ne prolongent pas forcément immédiatement le chapitre 1.",
    create: "Créer un compte auteur",
    signin: "J'ai déjà un compte",
    help: "Comment fonctionne First Reads ?",
    status: "First Reads accueille les manuscrits achevés. Chaque auteur prépare son livre en privé et autorise explicitement chaque diffusion.",
    accountNote: "Votre compte NextScenes ne publie aucun manuscrit automatiquement. Vous choisissez les lectures que vous autorisez.",
  } : {
    eyebrow: "NEXTSCENES · FIRST READS",
    heading: "Explore First Reads",
    intro: "Discover completed books through opening chapters and selected reading installments, shared with their authors' approval.",
    projectHub: "Enter the App",
    home: "Back to homepage",
    shelf: "Books to discover",
    bookStatus: "CHAPTER ONE AVAILABLE",
    bookSummary: "By Kola King. Read this historical novel in the Royal Reader.",
    readBook: "Read the Book",
    browseBooks: "View First Reads Collection",
    authorTitle: "Already completed your manuscript?",
    authorIntro: "First Reads lets authors of completed books share selected readings while retaining ownership of their work.",
    steps: [
      ["1", "Create your book", "Sign in, open First Reads from Project Hub, and complete Book Setup."],
      ["2", "Import your manuscript", "In Book Workspace, import your complete Word (.docx) file, check its chapters and save privately."],
      ["3", "Check your book", "Review the full manuscript, covers, formatting and your publication rights."],
      ["4", "Authorize Chapter One", "In Review, preview the entire chapter, confirm the text, then authorize its publication."],
      ["5", "Release one serial at a time", "Normally 2–3 per chapter, around 1,200 words (preferably 1,000–1,500). Use Preview Next Serial and authorize each separately."],
      ["6", "Share and follow feedback", "Share the public link. Chapter One stays available; only the latest five authorized serials remain visible. Stop around two thirds of the book."],
    ],
    rights: "Participation is voluntary and unpaid, with no voting or scene proposals. The full manuscript remains private. Only authorized reading is public. Covers, About the Author and every release require approval.",
    readerTitle: "For readers",
    readerNote: "Chapter One → evaluation → transition page → latest authorized serials, each followed by an evaluation. Later serials may not immediately follow Chapter One.",
    create: "Create a writer account",
    signin: "I already have an account",
    help: "How First Reads works",
    status: "First Reads welcomes completed manuscripts. Authors prepare their books privately and approve every public release.",
    accountNote: "A NextScenes account does not publish your manuscript automatically. You choose exactly what readers may see.",
  };

  const linkButton: CSSProperties = {
    display: "inline-flex", justifyContent: "center", alignItems: "center",
    textAlign: "center", minHeight: 46, padding: "10px 17px",
    borderRadius: 12, fontSize: 14, fontWeight: 800, textDecoration: "none",
    boxSizing: "border-box",
  };
  const textLink: CSSProperties = {
    color: "#0a6044", fontWeight: 750, textDecoration: "underline",
    textUnderlineOffset: 3, fontSize: 14,
  };

  return (
    <main data-first-reads-explore-v2="single-public-destination"
      style={{width:"100%",maxWidth:1040,margin:"clamp(18px,3vw,34px) auto 62px",
        padding:"0 16px",boxSizing:"border-box"}}>
      <section style={{background:"#fff",border:"1px solid #c9dfd0",borderRadius:22,
        boxShadow:"0 15px 42px rgba(17,66,45,.07)",
        padding:"clamp(20px,4vw,40px)"}}>
        <nav aria-label={fr ? "Fil d’Ariane" : "Breadcrumbs"} style={{display:"flex",gap:8,alignItems:"center",fontSize:13,marginBottom:14,color:"#5c7566"}}>
          <Link href={home} style={{color:"#0b6246"}}>{fr ? "Accueil" : "Home"}</Link><span aria-hidden="true">›</span>
          <span aria-current="page">First Reads</span>
        </nav>
        <div style={{fontSize:11,color:"#137048",fontWeight:900,letterSpacing:".12em"}}>
          {t.eyebrow}
        </div>
        <h1 style={{font:"600 clamp(29px,3.9vw,40px)/1.15 Georgia,serif",
          color:"#0c4736",margin:"12px 0 10px"}}>{t.heading}</h1>
        <p style={{fontSize:16,color:"#445e51",lineHeight:1.55,margin:"0 0 20px",
          maxWidth:750}}>{t.intro}</p>
        <nav aria-label={fr ? "Navigation First Reads" : "First Reads navigation"}
          style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:11}}>
          <a data-first-reads-enter-app="true" href={appEntry}
            style={{...linkButton,color:"#fff",background:"#0b6246"}}>{t.projectHub}</a>
          <Link href={home} style={{...linkButton,color:"#0a6044",
            background:"#fff",border:"1px solid #b5d4c1"}}>{t.home}</Link>
        </nav>
        <section aria-labelledby="first-reads-shelf" style={{marginTop:29}}>
          <h2 id="first-reads-shelf" style={{font:"600 24px/1.25 Georgia,serif",
            color:"#0c4b37",margin:"0 0 13px"}}>{t.shelf}</h2>
          {/* Only an explicitly authorized public First Reads release may be featured. */}
          <div data-first-reads-featured-book="queen-amina" style={{
            display:"flex",alignItems:"center",flexWrap:"wrap",gap:"clamp(16px,3vw,26px)",
            border:"1px solid #b7d5c0",background:"#f3f9f4",
            borderRadius:15,padding:"clamp(16px,3vw,24px)"}}>
            <div style={{position:"relative",flex:"0 0 auto",width:125,lineHeight:0}} data-first-reads-cover-anchor="true">
              <a href={readingUrl} aria-label={t.readBook} style={{display:"block",lineHeight:0}}>
                <Image src={QUEEN_AMINA_FIRST_READS.cover}
                  alt="Queen Amina: Soldier on Horseback book cover"
                  width={125} height={188} unoptimized
                  style={{width:125,height:"auto",borderRadius:6,boxShadow:"4px 9px 20px rgba(17,66,45,.18)"}}/>
              </a>
              <FirstReadsNewReleaseIcon storyId={queenAminaPublicStoryId()} href={readingUrl} language={language}/>
            </div>
            <div style={{flex:"1 1 230px",minWidth:0}}>
              <strong style={{fontSize:11,letterSpacing:".09em",color:"#146746"}}>{t.bookStatus}</strong>
              <h3 style={{font:"600 22px/1.25 Georgia,serif",color:"#0a4937",margin:"8px 0"}}>
                {QUEEN_AMINA_FIRST_READS.title}
              </h3>
              <p style={{fontSize:14,color:"#4b6758",lineHeight:1.55,margin:"0 0 15px"}}>{t.bookSummary}</p>
              <LiteraryEvaluationPending language={language} storyId={queenAminaPublicStoryId()} />
              <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:13}}>
                <a href={readingUrl} style={{...linkButton,color:"#fff",background:"#0b6246"}}>{t.readBook}</a>
                <Link href={fr ? "/fr/first-reads/books/queen-amina" : "/first-reads/books/queen-amina"} style={textLink}>{fr ? "Découvrir le roman" : "Discover the novel"}</Link>
                <Link href={collection} style={textLink}>{t.browseBooks}</Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="first-reads-author" style={{
          borderTop:"1px solid #dce8df",paddingTop:23,marginTop:26}}>
          <h2 id="first-reads-author" style={{font:"600 clamp(22px,3vw,26px)/1.25 Georgia,serif",
            color:"#0c4b37",margin:"0 0 7px"}}>{t.authorTitle}</h2>
          <p style={{fontSize:15,lineHeight:1.5,color:"#445e51",
            margin:"0 0 17px"}}>{t.authorIntro}</p>
          <h3 id="how-first-reads-works" style={{font:"600 clamp(20px,2.2vw,24px)/1.25 Georgia,serif",color:"#124936",margin:"10px 0 14px",scrollMarginTop:110}}>{t.help}</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,285px),1fr))",
            gap:10}}>
            {t.steps.map(([number,title,description])=>(
              <div key={number} style={{border:"1px solid #d5e7db",
                borderRadius:12,padding:"13px 14px",background:"#fbfdfb"}}>
                <span aria-hidden="true" style={{color:"#116647",fontSize:12,
                  fontWeight:900}}>{number}</span>
                <strong style={{display:"block",margin:"4px 0 5px",
                  color:"#113e2f"}}>{title}</strong>
                <p style={{fontSize:13,lineHeight:1.5,color:"#52685b",
                  margin:0}}>{description}</p>
              </div>
            ))}
          </div>
          <p role="note" style={{margin:"15px 0 10px",padding:"11px 13px",
            border:"1px solid #d5e7db",borderRadius:10,background:"#f7fbf8",
            fontSize:13,lineHeight:1.55,color:"#476152"}}>
            <strong>{t.readerTitle}:</strong> {t.readerNote}
          </p>
          <p style={{fontSize:13,lineHeight:1.55,color:"#456152",margin:"15px 0"}}>
            {t.rights}
          </p>
          <div style={{display:"flex",gap:"12px 20px",alignItems:"center",
            flexWrap:"wrap",marginTop:10}}>
            <a href={register} style={textLink}>{t.create}</a>
            <a href={login} style={textLink}>{t.signin}</a>
          </div>
        </section>
      </section>
      <LiteraryDiscoveryLinks locale={language} current="first-reads" />
    </main>
  );
}
