import LiteraryEvaluationPending from "./LiteraryEvaluationPending";
import FirstReadsNewReleaseIcon from "./FirstReadsNewReleaseIcon";
import Image from "next/image";
import Link from "next/link";
import type { EditorialSpotlight } from "@/app/lib/publicEditorialSpotlight";
import { FEATURED_STORIES, FEATURED_STORIES_FR, type FeaturedStory } from "@/app/lib/featuredStories";
import PublicCommunityPreviewV1 from "./PublicCommunityPreviewV1";
import DevelopingStoriesV1 from "./DevelopingStoriesV1";
import ResolvedPublicStoryLink from "./ResolvedPublicStoryLink";
import EditorialSpotlightImage from "./EditorialSpotlightImage";
import SocialPlatformIcon, { SOCIAL_CHANNELS } from "./SocialPlatformIcon";
import { QUEEN_AMINA_FIRST_READS, queenAminaPublicReadingUrl, queenAminaPublicStoryId } from "@/app/lib/firstReadsApprovedBooks";
import styles from "./PublicHomepageV2.module.css";

// Next.js can safely resize local assets and the two configured external image hosts.
// Unknown external image hosts retain the existing direct-download behavior.
function canOptimizePublicImage(src: string): boolean {
  const value = String(src || "");
  return (
    (value.startsWith("/") && !value.startsWith("//")) ||
    /^https:\/\/(?:images\.unsplash\.com|grkvsllcpotylcvbecuj\.supabase\.co)\//i.test(value)
  );
}

type Language = "en" | "fr";
type Mystery = {
  ref: string;
  title: string;
  teaser: string;
  imageSrc: string;
  imageAlt: string;
  cta: string;
};
type Reading = {
  label: string;
  title: string;
  author: string;
  description: string;
  href?: string;
  cover?: string;
  imageAlt?: string;
  cta?: string;
};

type Props = {
  language: Language;
  stories: FeaturedStory[];
  mystery: Mystery;
  mysteryHref: string;
  reading: Reading;
  storiesHref: string;
  spotlight?: EditorialSpotlight | null;
};

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://app.nextscenes.org";
const copy = {
  en: {
    eyebrow: "READ · WRITE · DISCOVER",
    headline: "Read a story. Create your own.",
    lede: "Discover books, follow stories as they grow, or begin something entirely your own.",
    read: "Explore stories",
    write: "Start writing",
    signupHint: "New here? Create a free account to write your story in Writer Studio.",
    returning: "Already registered? Open the app",
    writerInfo: "Discover the writing tools",
    confidence: "Free core participation · No tour required · Explore at your own pace",
    covers: "Stories in progress & published books",
    communityEyebrow: "COMMUNITY CONVERSATIONS",
    communityTitle: "Community Conversations",
    communityLead: "Live Feedback from public storylines and Writer Studio Reader Response. Read the comments, see replies and continue the discussion. Private and Beta Feedback remain protected.",
    joinCommunity: "Explore public storylines",
    discuss: "Open public story",
    motionEyebrow: "STORIES IN MOTION",
    motionTitle: "Follow stories as they grow.",
    motionLead: "Works currently being created on NextScenes. Covers appear only when approved and publicly available.",
    spotlightEyebrow: "HOME SPOTLIGHT",
    spotlightTitle: "Words and writers worth remembering.",
    authorMonth: "Writer Spotlight",
    bookMonth: "Book Spotlight",
    wordsTitle: "Daily Words",
    helpCta: "New here? Get help when you need it",
    installCta: "Install NextScenes on your phone",
    booksEyebrow: "OPEN A STORY",
    booksTitle: "Discover something worth reading.",
    browse: "Browse all stories",
    publishedCatalogue: "Published books",
    published: "Published",
    inDevelopment: "In development",
    publicationLink: "View publication",
    openStory: "Open story",
    didieEyebrow: "FEATURED NOVEL · HISTORICAL FICTION",
    didieTitle: "The Story of Didie",
    didieLead: "Love beyond custom. A truth buried in silence. A destiny that still demands an answer.",
    didieEdition: "Published in English · Available on Amazon",
    didieCta: "Discover Didie",
    journeyKicker: "FOR WRITERS · MORE THAN A MANUSCRIPT",
    journeyTitle: "From your first words to a professionally formatted book.",
    journeyLine: "Write. Edit. Organise. Format. Prepare to publish.",
    journeyParagraph: "NextScenes brings the book-creation journey together in one workspace. Develop your story, refine your writing, organise your chapters, and transform your manuscript into a professionally formatted book interior designed for publication.",
    journeyClosing: "More than a writing platform. A place to bring your book to life.",
    stepsTitle: "YOUR BOOK · ONE CONNECTED WORKSPACE",
    steps: ["Write your story", "Edit and refine", "Organise chapters", "Format the book interior", "Prepare for publication"],
    stepsFoot: "A real book interior—not just a stack of draft pages.",
    curiosity: "A LITTLE CURIOSITY",
    curiosityTitle: "A reason to come back.",
    mysteryTitle: "FEATURED MYSTERY · MYSTERY250",
    tryMystery: "Try a mystery",
    readingTitle: "READING SPOTLIGHT",
    discoverReading: "Discover this book",
    discovery: "Explore more books",
    welcome: "Ready to explore? You're welcome already.",
    welcomeText: "Create a free account as a reader or writer. Already registered? Open the app from the menu.",
    welcomeCTA: "Create a free account",
    guideTitle: "Show the 20-second guide",
    guideText: "Discover stories in Reader View. Create a project in Project Hub. Write and organise scenes in Writer Studio. Learn more whenever you wish.",
  },
  fr: {
    eyebrow: "LIRE · ÉCRIRE · DÉCOUVRIR",
    headline: "Lisez une histoire. Créez la vôtre.",
    lede: "Découvrez des livres, suivez des récits qui prennent forme ou commencez votre propre aventure.",
    read: "Explorer les histoires",
    write: "Commencer à écrire",
    signupHint: "Vous débutez ? Créez un compte gratuit pour écrire votre histoire dans Writer Studio.",
    returning: "Déjà inscrit ? Ouvrir l’application",
    writerInfo: "Découvrir les outils d’écriture",
    confidence: "Participation de base gratuite · Aucun parcours imposé · Explorez à votre rythme",
    covers: "Récits en cours et livres publiés",
    communityEyebrow: "DISCUSSIONS DE LA COMMUNAUTÉ",
    communityTitle: "Conversations communautaires",
    communityLead: "Retours en direct des récits publics et des réponses aux lecteurs dans Writer Studio. Consultez les commentaires et leurs réponses. Les échanges privés restent protégés.",
    joinCommunity: "Explorer les histoires publiques",
    discuss: "Ouvrir ce récit public",
    motionEyebrow: "RÉCITS EN MOUVEMENT",
    motionTitle: "Suivez les récits en évolution.",
    motionLead: "Des œuvres en cours de création sur NextScenes. Seules les couvertures approuvées et publiques sont affichées.",
    spotlightEyebrow: "À LA UNE",
    spotlightTitle: "Des mots et des auteurs à redécouvrir.",
    authorMonth: "Portrait d'auteur",
    bookMonth: "Un livre à découvrir",
    wordsTitle: "Pensée du jour",
    helpCta: "Besoin d'aide ? Consultez nos guides",
    installCta: "Installer NextScenes sur votre téléphone",
    booksEyebrow: "OUVRIR UNE HISTOIRE",
    booksTitle: "Découvrez des histoires qui valent la lecture.",
    browse: "Explorer toutes les histoires",
    publishedCatalogue: "Livres publiés",
    published: "Publié",
    inDevelopment: "En développement",
    publicationLink: "Voir la publication",
    openStory: "Ouvrir l’histoire",
    didieEyebrow: "ROMAN À LA UNE · FICTION HISTORIQUE",
    didieTitle: "The Story of Didie",
    didieLead: "Un amour au-delà des coutumes. Une vérité enfouie dans le silence. Un destin qui réclame encore une réponse.",
    didieEdition: "Roman disponible en anglais uniquement",
    didieCta: "Découvrir Didie",
    journeyKicker: "POUR LES AUTEURS · BIEN PLUS QU’UN MANUSCRIT",
    journeyTitle: "De vos premiers mots à un livre mis en page professionnellement.",
    journeyLine: "Écrivez. Révisez. Organisez. Mettez en page. Préparez la publication.",
    journeyParagraph: "NextScenes réunit les étapes de création d’un livre dans un même espace. Développez votre histoire, affinez votre texte, organisez vos chapitres et transformez votre manuscrit en un intérieur de livre mis en page professionnellement, conçu pour la publication.",
    journeyClosing: "Plus qu’une plateforme d’écriture. Un espace pour donner vie à votre livre.",
    stepsTitle: "VOTRE LIVRE · UN ESPACE UNIQUE",
    steps: ["Écrire votre histoire", "Réviser et affiner", "Organiser les chapitres", "Mettre en page l’intérieur du livre", "Préparer la publication"],
    stepsFoot: "Un véritable intérieur de livre, pas simplement des pages de brouillon.",
    curiosity: "UN PEU DE CURIOSITÉ",
    curiosityTitle: "Une raison de revenir.",
    mysteryTitle: "ÉNIGME À LA UNE · MYSTERY250",
    tryMystery: "Résoudre une énigme",
    readingTitle: "À LIRE",
    discoverReading: "Découvrir ce livre",
    discovery: "Découvrir d’autres livres",
    welcome: "Prêt à découvrir ? Vous êtes déjà le bienvenu.",
    welcomeText: "Créez un compte gratuit en tant que lecteur ou auteur. Déjà inscrit ? Ouvrez l’application depuis le menu.",
    welcomeCTA: "Créer un compte gratuit",
    guideTitle: "Afficher le guide en 20 secondes",
    guideText: "Découvrez les récits en mode lecture. Créez un projet dans le Centre de projets. Écrivez et organisez vos scènes dans Writer Studio. Des explications restent disponibles à tout moment.",
  },
} as const;

function isPublished(story: FeaturedStory) {
  const status = String(story.publicationStatus || "").toLowerCase().replace(/[\s_-]/g, "");
  const label = String(story.publicationLabel || "").toLowerCase();
  return status === "publishedamazon" || status === "publishedelsewhere" ||
    label === "published" || label.includes("published on amazon");
}

function selectFeatured(stories: FeaturedStory[], language: Language): FeaturedStory[] {
  const available = (Array.isArray(stories) ? stories : []).filter(s => Boolean(s?.title && s?.cover && s?.href));
  const fallback = language === "fr" ? FEATURED_STORIES_FR : FEATURED_STORIES;
  const find = (pattern: RegExp) => available.find(s => pattern.test(s.title)) || fallback.find(s => pattern.test(s.title));
  const ugo = find(/ugo.*magic.*seed/i);
  const reflections = find(/reflections.*wayfarer|réflexions.*voyageur/i);
  const ugoCard: FeaturedStory = ugo || {
    id: "ugo-magic-seed-public-entry",
    title: "Ugo and the Magic Seed",
    author: "Trone",
    hook: language === "fr" ? "Une jeune fille découvre une graine mystérieuse." : "A magical seed, a young girl and a lesson in kindness.",
    cta: "Open story", href: appUrl + "/reader-view?storyId=6a2984a9e2727b95968cf87c",
    cover: "https://grkvsllcpotylcvbecuj.supabase.co/storage/v1/object/public/story-covers/69623c5a3f3a3c7b988420a6/2026-06-10T15-34-56-054Z-2f9be5e7-81ec-43a1-bb0a-38067a553e9b-site-cover.png",
    badge: "In development", badgeTone: "featured", publicationStatus: "notPublished",
  };
  const shadows: FeaturedStory = {
    id: "shadows-harbour-v1c-review",
    title: "Shadows of the Harbour",
    author: "Ugochukwu Ezeji",
    hook: language === "fr" ? "Une enquête sur un réseau de stupéfiants." : "A drugs bust investigation.",
    cta: "Find story", href: appUrl + "/storylines?q=Shadows%20of%20the%20Harbour",
    cover: "/images/covers/v1c-approved/shadows-of-the-harbour.webp",
    badge: "On NextScenes", badgeTone: "featured", publicationStatus: "notPublished",
  };
  const reflectionsCard: FeaturedStory = {
    ...(reflections || {
      id: "reflections-wayfarer-public", title: "Reflections of the Wayfarer",
      author: "Goddy Oguzie", hook: "Reflections on choices, character and the lessons life teaches.",
      cta: "Open story", href: appUrl + "/storylines",
      cover: "/images/covers/featured-flat/reflections-wayfarer.webp",
      badge: "Published", badgeTone: "published-amazon",
    }),
    publicationStatus: "publishedAmazon",
    publicationUrl: undefined,
    title: language === "fr" ? "Réflexions d’un Voyageur" : "Reflections of the Wayfarer",
    author: "Goddy Oguzie",
    cover: language === "fr" ? "/images/covers/featured-flat/reflexions-voyageur.webp" : "/images/covers/featured-flat/reflections-wayfarer.webp",
    href: language === "fr" ? "/fr/books/reflexions-dun-voyageur" : "/books/reflections-of-the-wayfarer",
  };
  const didie: FeaturedStory = {
    id: "the-story-of-didie-published",
    title: "The Story of Didie",
    author: "Goddy Oguzie",
    hook: language === "fr" ? "Amour, tradition et justice au Nigeria du début du XXe siècle." : "Love, tradition and justice across generations in early twentieth-century Nigeria.",
    cta: "Discover Didie",
    href: language === "fr" ? "/fr/books/didie" : "/books/didie",
    cover: "/images/books/didie/approved-front.webp",
    badge: "Published", badgeTone: "published-amazon",
    publicationStatus: "publishedAmazon",
  };
  return [ugoCard, shadows, reflectionsCard, didie];
}


export default function PublicHomepageV2({language, stories, mystery, mysteryHref, reading, storiesHref, spotlight}: Props) {
  const t = copy[language];
  const writerFullText = language === "fr"
    ? (spotlight?.writer?.fullTextFr || spotlight?.writer?.fullText || "")
    : (spotlight?.writer?.fullText || "");
  const bookFullText = language === "fr"
    ? (spotlight?.book?.fullTextFr || spotlight?.book?.fullText || "")
    : (spotlight?.book?.fullText || "");
  const bookCover = language === "fr"
    ? (spotlight?.book?.coverUrlFr || spotlight?.book?.coverUrl || "")
    : (spotlight?.book?.coverUrl || "");

  const featured = selectFeatured(stories, language);
  const heroCovers = [
    { ...featured[0], title: "The Kingdom Beneath the Baobab", cover: "/images/covers/v1c-approved/kingdom-beneath-baobab.webp" },
    { ...featured[1], title: "The Trials of Tarllus", cover: language === "fr" ? "/images/covers/featured-flat/trials-of-tarllus-fr.webp" : "/images/covers/featured-flat/trials-of-tarllus-en.webp" },
    { ...featured[1], title: "Shadows of the Harbour", cover: "/images/covers/v1c-approved/shadows-of-the-harbour.webp" }
  ];
  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-label={t.headline}>
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}>{t.eyebrow}</div>
            <h1>{t.headline}</h1>
            <p className={styles.heroLede}>{t.lede}</p>
            <div className={styles.heroActions}>
              <Link className={`${styles.button} ${styles.gold}`} href={storiesHref}>{t.read} →</Link>
              <a className={`${styles.button} ${styles.green}`} href={`${appUrl}/register?lang=${language}&intent=writer`}>{t.write} →</a>
            </div>
            <p style={{margin:"12px 0 8px"}}><Link className={styles.textLink} style={{fontWeight:750,fontSize:"1.05rem"}} href={language === "fr" ? "/fr/jeunes-lecteurs" : "/young-readers"}>{language === "fr" ? "Collection Jeunes Lecteurs" : "Young Readers Collection"} →</Link></p>
            <p className={styles.signupHint}>{t.signupHint} <a className={styles.textLink} href={`${appUrl}/?lang=${language}`}>{t.returning}</a></p>
            <p className={styles.confidence}>✓ {t.confidence}</p>
            <div className={styles.heroHelpLinks}>
              <Link className={styles.textLink} href={language === "fr" ? "/fr/help" : "/help"}>{t.helpCta} →</Link>
              <Link className={styles.textLink} href={language === "fr" ? "/fr/help#install" : "/help#install"}>{t.installCta} →</Link>
            </div>
          </div>
          <div className={styles.artStage} aria-label={t.covers}>
            {heroCovers.map((story, i) => (
              <Image key={story.id} src={story.cover} alt={`${story.title} cover`}
                width={300} height={440}
                sizes="(max-width: 720px) 151px, 228px"
                loading="eager"
                fetchPriority={i === 1 ? "high" : "auto"}
                unoptimized={!canOptimizePublicImage(story.cover)}
                className={`${styles.artCover} ${i===0 ? styles.leftCover : i===1 ? styles.middleCover : styles.rightCover}`} />
            ))}
            <span className={styles.visualLabel}>{t.covers}</span>
          </div>
        </div>
      </section>

      <section className={styles.booksSection} id="books" aria-label={t.booksTitle}>
        <div className={styles.wrap}>
          <div className={styles.sectionHeading}>
            <div><div className={styles.eyebrow}>{t.booksEyebrow}</div><h2>{t.booksTitle}</h2></div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 22px", alignItems: "center" }}>
              <Link className={styles.textLink} href={language === "fr" ? "/fr/books" : "/books"}>{t.publishedCatalogue} →</Link>
              <Link className={styles.textLink} href={storiesHref}>{t.browse} →</Link>
            </div>
          </div>
          <div className={styles.bookGrid}>
            {featured.map(story => {
              const published = isPublished(story);
              const link = published && story.publicationUrl ? story.publicationUrl : story.href;
              return (
                <article key={story.id} className={styles.bookCard}>
                  {story.id === "shadows-harbour-v1c-review" ? (
                    <ResolvedPublicStoryLink storyKey="shadows" language={language} appUrl={appUrl} className={styles.bookImageLink} ariaLabel={`${t.openStory}: ${story.title}`}>
                      <Image src={story.cover} alt={`${story.title} cover`} width={180} height={250} sizes="(max-width: 390px) 155px, (max-width: 720px) 125px, 146px" unoptimized={!canOptimizePublicImage(story.cover)} className={styles.bookCover} />
                    </ResolvedPublicStoryLink>
                  ) : (
                    <Link href={story.href} className={styles.bookImageLink} aria-label={`${t.openStory}: ${story.title}`}>
                      <Image src={story.cover} alt={`${story.title} cover`} width={180} height={250} sizes="(max-width: 390px) 155px, (max-width: 720px) 125px, 146px" unoptimized={!canOptimizePublicImage(story.cover)} className={styles.bookCover} />
                    </Link>
                  )}
                  <h3>{story.title}</h3>
                  <p className={styles.bookDescription}>{story.hook}</p>
                  <div className={styles.bookBottom}>
                    <span className={`${styles.pill} ${published ? styles.pillPublished : ""}`}>{published ? t.published : t.inDevelopment}</span>
                    {published && story.publicationUrl ? (
                      <a className={styles.textLink} href={link} target="_blank" rel="noopener noreferrer">{t.publicationLink} →</a>
                    ) : (
                      story.id === "shadows-harbour-v1c-review" ?
                        <ResolvedPublicStoryLink storyKey="shadows" language={language} appUrl={appUrl} className={styles.textLink}>{t.openStory} →</ResolvedPublicStoryLink> :
                        <Link className={styles.textLink} href={link}>{t.openStory} →</Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <aside className={styles.didieFeature} aria-label={t.didieEyebrow}>
            <Link href={language === "fr" ? "/fr/books/didie" : "/books/didie"} className={styles.didieArt} aria-label={t.didieCta}>
              <Image src="/images/books/didie/approved-front.webp" alt="The Story of Didie book cover" width={112} height={168} sizes="(max-width: 500px) 86px, 112px" className={styles.didieCover} />
            </Link>
            <div className={styles.didieDetails}>
              <div className={styles.eyebrow}>{t.didieEyebrow}</div>
              <h3>{t.didieTitle}</h3>
              <p>{t.didieLead}</p>
              <span className={styles.didieEdition}>{t.didieEdition}</span>
            </div>
            <Link className={`${styles.button} ${styles.didieAction}`} href={language === "fr" ? "/fr/books/didie" : "/books/didie"}>
              {t.didieCta} →
            </Link>
          </aside>
          <aside className={`${styles.didieFeature} ${styles.guestFeature}`} aria-label={language === "fr" ? "Nouvelle publication de Kola King" : "New release by Kola King"}>
            <Link
              href={language === "fr" ? "/fr/books/a-place-in-the-sun" : "/books/a-place-in-the-sun"}
              className={styles.didieArt}
              aria-label={language === "fr" ? "Découvrir A Place in the Sun" : "Discover A Place in the Sun"}
            >
              <Image
                src="/images/covers/featured-flat/a-place-in-the-sun-sharp.webp"
                alt="A Place in the Sun by Kola King, book cover"
                width={112}
                height={168}
                sizes="(max-width: 500px) 86px, 112px"
                className={styles.didieCover}
              />
            </Link>
            <div className={styles.didieDetails}>
              <div className={styles.eyebrow}>
                {language === "fr" ? "NOUVELLE PUBLICATION · KOLA KING" : "NEW PUBLICATION · KOLA KING"}
              </div>
              <h3>A Place in the Sun</h3>
              <p>{language === "fr"
                ? "Un roman sur l’amour, les traditions et la liberté de choisir. Édition publiée en anglais."
                : "A novel about love, tradition and the freedom to choose. English-language paperback."}</p>
              <span className={styles.didieEdition}>
                {language === "fr"
                  ? "Publié en anglais · Disponible sur Amazon"
                  : "Published in English · Available on Amazon"}
              </span>
            </div>
            <Link
              className={`${styles.button} ${styles.didieAction}`}
              href={language === "fr" ? "/fr/books/a-place-in-the-sun" : "/books/a-place-in-the-sun"}
            >
              {language === "fr" ? "Découvrir le roman" : "Explore the novel"} →
            </Link>
          </aside>
          <aside className={styles.didieFeature + " " + styles.firstReadsFeature}
            aria-label={language === "fr" ? "First Reads : Queen Amina" : "First Reads: Queen Amina"}>
            <div className={styles.firstReadsCoverAnchor}>
              <a className={styles.didieArt} href={queenAminaPublicReadingUrl(appUrl)}
                aria-label={language === "fr" ? "Lire Queen Amina" : "Read Queen Amina"}>
                <Image src={QUEEN_AMINA_FIRST_READS.cover} alt="Queen Amina: Soldier on Horseback, approved book cover"
                  width={135} height={203} unoptimized className={styles.didieCover} />
              </a>
              <FirstReadsNewReleaseIcon storyId={queenAminaPublicStoryId()} href={queenAminaPublicReadingUrl(appUrl)} language={language}/>
            </div>
            <div className={styles.didieDetails}>
              <div className={styles.eyebrow}>
                {language === "fr" ? "FIRST READS · PREMIER CHAPITRE DISPONIBLE" : "FIRST READS · CHAPTER ONE AVAILABLE"}
              </div>
              <h3>{QUEEN_AMINA_FIRST_READS.title}</h3>
              <p>{language === "fr"
                ? "Découvrez le roman de Kola King dans notre Édition Royale. Texte en anglais."
                : "Discover Kola King's novel in the Royal Reader."}</p>
              <span className={styles.didieEdition}>
                {language === "fr" ? "Par Kola King" : "By Kola King"}
              </span>
              <LiteraryEvaluationPending language={language} storyId={queenAminaPublicStoryId()} fiveStars />
              <div className={styles.firstReadsDiscoveryLinks}>
                <Link href={language === "fr" ? "/fr/first-reads/books/queen-amina" : "/first-reads/books/queen-amina"} className={styles.firstReadsDiscoverLink}>{language === "fr" ? "Découvrir le roman" : "Discover the novel"} <span aria-hidden="true">→</span></Link>
                <Link href={language === "fr" ? "/fr/first-reads/explore" : "/first-reads/explore"}
                  className={styles.firstReadsExploreLink}>{language === "fr" ? "Explorer First Reads" : "Explore First Reads"} <span aria-hidden="true">→</span></Link>
              </div>
            </div>
            <a className={styles.button + " " + styles.didieAction + " " + styles.firstReadsAction}
              href={queenAminaPublicReadingUrl(appUrl)}>
              {language === "fr" ? "Lire le livre" : "Read the Book"} →
            </a>
          </aside>
        </div>
      </section>

      <section className={styles.youngReaders} id="young-readers" aria-labelledby="young-readers-heading">
        <div className={styles.wrap}>
          <article className={styles.youngReadersCard}>
            <Link href={language === "fr" ? "/fr/jeunes-lecteurs" : "/young-readers"} className={styles.youngReadersArt} aria-label={language === "fr" ? "Découvrir la collection Jeunes Lecteurs" : "Explore the Young Readers Collection"}>
              <Image src={language === "fr" ? "/images/covers/featured-flat/ugo-femme-papillon.webp" : "/images/covers/featured-flat/ugo-butterfly-woman.webp"} alt={language === "fr" ? "Ugo et la Femme-Papillon" : "Ugo and the Butterfly Woman"} width={140} height={140} sizes="140px"/>
              <Image src={language === "fr" ? "/images/covers/featured-flat/ugo-et-son-petit-chien.webp" : "/images/covers/ugo-her-pet-dog-flat-2d.webp"} alt={language === "fr" ? "Ugo et son petit chien" : "Ugo and Her Pet Dog"} width={140} height={140} sizes="140px"/>
            </Link>
            <div className={styles.youngReadersCopy}>
              <div className={styles.eyebrow}>{language === "fr" ? "LIRE · APPRENDRE · GRANDIR" : "READ · LEARN · GROW"}</div>
              <h2 id="young-readers-heading">{language === "fr" ? "Collection Jeunes Lecteurs" : "Young Readers Collection"}</h2>
              <p>{language === "fr" ? "Pars à l’aventure avec Ugo ! Des histoires en français et en anglais, des mots à découvrir et des activités à partager avec un adulte de confiance." : "Come on an adventure with Ugo! Discover English and French storybooks, new words and activities to enjoy with a trusted adult."}</p>
              <p className={styles.youngReadersNote}>{language === "fr" ? "Cahier d’activités en français et en anglais, 7–10 ans." : "Activity workbook in English and French, ages 7–10."}</p>
              <Link className={`${styles.button} ${styles.green}`} href={language === "fr" ? "/fr/jeunes-lecteurs" : "/young-readers"}>{language === "fr" ? "Explorer la collection" : "Explore Young Readers"} →</Link>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.community} id="community" aria-label={t.communityTitle}>
        <div className={styles.wrap}>
          <h2>{t.communityTitle}</h2>
          <PublicCommunityPreviewV1 language={language} />
        </div>
      </section>

      <section className={styles.socialConversation} id="social-conversations" aria-label={language === "fr" ? "Échanges sur les réseaux" : "Connect beyond NextScenes"}>
        <div className={styles.wrap}>
          <div className={styles.eyebrow}>{language === "fr" ? "COMMUNAUTÉ SUR LES RÉSEAUX" : "SOCIAL CONVERSATIONS"}</div>
          <h2>{language === "fr" ? "La conversation continue ailleurs." : "The conversation continues beyond our pages."}</h2>
          <div className={styles.socialConversationLinks}>
            {SOCIAL_CHANNELS.map((channel) => (
              <a key={channel.id} href={channel.url} target="_blank" rel="noopener noreferrer"
                aria-label={language === "fr" ? "NextScenes sur " + channel.name : "NextScenes on " + channel.name}>
                <SocialPlatformIcon platform={channel.id} className={styles.socialConversationIcon} />
                <span>{channel.name} · {language === "fr" ? channel.fr : channel.en}</span>
                <span aria-hidden="true" className={styles.socialExternal}>↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.motion} id="stories-in-motion" aria-label={t.motionTitle}>
        <div className={styles.wrap}>
          <div className={styles.eyebrow}>{t.motionEyebrow}</div>
          <h2>{t.motionTitle}</h2>
          <p>{t.motionLead}</p>
          <DevelopingStoriesV1 language={language} appUrl={appUrl} />
        </div>
      </section>

      <section className={styles.spotlight} id="spotlight">
        <div className={styles.wrap}>
          <div className={styles.eyebrow}>{t.spotlightEyebrow}</div>
          <h2>{t.spotlightTitle}</h2>
          <div className={styles.spotlightGrid}>
            <article className={styles.spotlightCard}>
              <div className={styles.eyebrow}>{t.authorMonth}</div>
              <h3>{spotlight?.writer?.name || "Mariama Bâ"}</h3>
              {spotlight?.writer?.monthLabel ? <small className={styles.spotlightMeta}>{spotlight.writer.monthLabel}</small> : null}
              <div className={styles.spotlightIntro}>
                <EditorialSpotlightImage
                  src={spotlight?.writer?.imageUrl}
                  alt={language === "fr" ? "Portrait de " + (spotlight?.writer?.name || "") : "Portrait of " + (spotlight?.writer?.name || "")}
                  className={styles.spotlightPortrait}
                />
                <p>{language === "fr" ? (spotlight?.writer?.teaserFr || spotlight?.writer?.teaser || "Une voix sénégalaise qui explore la dignité, la famille et la place des femmes.") : (spotlight?.writer?.teaser || "A Senegalese writer whose work examines dignity, family and women's lives.")}</p>
              </div>
              {(writerFullText || spotlight?.writer?.works?.length) ? (
                <details className={styles.spotlightDetails}>
                  <summary>{language === "fr" ? "Lire le portrait complet" : "Read full profile"}</summary>
                  <div className={styles.spotlightExpanded}>
                    {writerFullText ? <p>{writerFullText}</p> : null}
                    {spotlight?.writer?.works?.length ? (
                      <>
                        <h4>{language === "fr" ? "Œuvres choisies" : "Selected works"}</h4>
                        <ul>{spotlight.writer.works.map((work, i) => <li key={i}>{work}</li>)}</ul>
                      </>
                    ) : null}
                  </div>
                </details>
              ) : null}
            </article>
            <article className={styles.spotlightCard}>
              <div className={styles.eyebrow}>{t.bookMonth}</div>
              <h3>{language === "fr" ? (spotlight?.book?.titleFr || spotlight?.book?.title || "Une si longue lettre") : (spotlight?.book?.title || "So Long a Letter")}</h3>
              {spotlight?.book?.author ? <small className={styles.spotlightMeta}>{language === "fr" ? "De " : "By "}{spotlight.book.author}</small> : null}
              <div className={styles.spotlightIntro}>
                <EditorialSpotlightImage
                  src={bookCover}
                  alt={language === "fr" ? "Couverture de " + (spotlight?.book?.titleFr || spotlight?.book?.title || "") : "Cover of " + (spotlight?.book?.title || "")}
                  className={styles.spotlightCover}
                  cover
                />
                <p>{language === "fr" ? (spotlight?.book?.teaserFr || spotlight?.book?.teaser || "Un roman épistolaire sur l'amitié, le mariage et le choix.") : (spotlight?.book?.teaser || "A novel told through a letter about friendship, marriage and choice.")}</p>
              </div>
              {bookFullText ? (
                <details className={styles.spotlightDetails}>
                  <summary>{language === "fr" ? "En savoir plus sur ce livre" : "Read more about this book"}</summary>
                  <div className={styles.spotlightExpanded}><p>{bookFullText}</p></div>
                </details>
              ) : null}
              {spotlight?.book?.linkUrl ? (
                <a className={styles.spotlightMoreLink} href={spotlight.book.linkUrl} target="_blank" rel="noopener noreferrer">
                  {language === "fr" ? "Découvrir le livre" : "Explore the book"} ↗
                </a>
              ) : null}
            </article>
            <article className={styles.spotlightCard}>
              <div className={styles.eyebrow}>{t.wordsTitle}</div>
              <h3>{language === "fr" ? "Pensée à méditer" : "A thought worth keeping"}</h3>
              <p className={styles.spotlightDailyQuote}>{language === "fr" ? (spotlight?.daily?.quoteFr || spotlight?.daily?.quote || "La dignité se protège par la vérité, le courage et la justice.") : (spotlight?.daily?.quote || "Dignity is protected through truth, courage and justice.")}</p>
              <small>{spotlight?.daily?.author || "NextScenes"}</small>
              {spotlight?.daily?.dateLabel ? <small className={styles.spotlightDate}>{language === "fr" ? (spotlight.daily.dateLabelFr || spotlight.daily.dateLabel) : spotlight.daily.dateLabel}</small> : null}
              {spotlight?.daily?.sourceTitle ? (
                <div className={styles.spotlightDailySource}>
                  <span>{language === "fr" ? "Source : " : "From: "}{spotlight.daily.sourceTitle}{spotlight.daily.sourceReference ? `, ${spotlight.daily.sourceReference}` : ""}</span>
                  {spotlight.daily.sourceUrl ? (
                    <a href={spotlight.daily.sourceUrl} rel="noopener noreferrer" target="_blank">
                      {language === "fr" ? "Découvrir l'œuvre" : "Discover the work"} ↗
                    </a>
                  ) : null}
                  {language === "fr" && spotlight.daily.translationCredit ? (
                    <small>{language === "fr" ? "Traduction : " : "Translation: "}{spotlight.daily.translationCredit}</small>
                  ) : null}
                </div>
              ) : null}
              {(language === "fr" ? spotlight?.daily?.reflectionFr : spotlight?.daily?.reflection) ? (
                <details className={styles.spotlightDetails} open>
                  <summary>{language === "fr" ? "Une pensée à approfondir" : "A thought to consider"}</summary>
                  <div className={styles.spotlightExpanded}>
                    <p>{language === "fr" ? spotlight?.daily?.reflectionFr : spotlight?.daily?.reflection}</p>
                  </div>
                </details>
              ) : null}
            </article>
          </div>
        </div>
      </section>

      <section className={styles.journey} id="for-writers" aria-label={t.journeyTitle}>
        <div className={`${styles.wrap} ${styles.journeyGrid}`}>
          <div className={styles.journeyCopy}>
            <div className={styles.eyebrow}>{t.journeyKicker}</div>
            <h2>{t.journeyTitle}</h2>
            <p className={styles.journeyLine}>{t.journeyLine}</p>
            <p>{t.journeyParagraph}</p>
            <strong>{t.journeyClosing}</strong>
            <div className={styles.writerActions}>
              <a className={`${styles.button} ${styles.green}`} href={`${appUrl}/register?lang=${language}&intent=writer`}>{t.write} →</a>
              <Link className={styles.textLink} href={language === "fr" ? "/fr/auteurs" : "/writers"}>{t.writerInfo} →</Link>
            </div>
            <p>
              {language === "fr" ? "Votre manuscrit est terminé ? " : "Have a completed manuscript? "}
              <Link className={styles.textLink} style={{ color: "#93620c", whiteSpace: "normal" }} href={language === "fr" ? "/fr/services-edition" : "/publishing-services"}>
                {language === "fr" ? "Services d’édition" : "Publishing Services"} →
              </Link>
            </p>
          </div>
          <div className={styles.stepsCard}>
            <div className={styles.eyebrow}>{t.stepsTitle}</div>
            <ol>{t.steps.map((step,i) => <li key={step}><span>{String(i+1).padStart(2,"0")}</span><strong>{step}</strong></li>)}</ol>
            <p>{t.stepsFoot}</p>
          </div>
        </div>
      </section>

      <section className={styles.curiosity} id="discover" aria-label={t.curiosityTitle}>
        <div className={styles.wrap}>
          <div className={styles.eyebrow}>{t.curiosity}</div><h2>{t.curiosityTitle}</h2>
          <div className={styles.spotGrid}>
            <article className={`${styles.spot} ${styles.spotMystery}`}>
              <div className={styles.spotCopy}>
                <div className={styles.eyebrow}>{t.mysteryTitle}</div>
                <h3>{mystery.title}</h3>
                <p>{mystery.teaser}</p>
                <Link href={mysteryHref}>{t.tryMystery} →</Link>
              </div>
              <div className={styles.spotImage}>
                <Image src={mystery.imageSrc} alt={mystery.imageAlt || mystery.title} width={410} height={320} sizes="(max-width: 720px) 34vw, 30vw" unoptimized={!canOptimizePublicImage(mystery.imageSrc)} />
              </div>
            </article>
            <article className={`${styles.spot} ${styles.spotReading}`}>
              <div className={styles.spotCopy}>
                <div className={styles.eyebrow}>{t.readingTitle}</div>
                <h3>{reading.title}</h3>
                <p>{reading.author} · {reading.description}</p>
                {reading.href ? <Link href={reading.href}>{reading.cta || t.discoverReading} →</Link> : <Link href={storiesHref}>{t.discovery} →</Link>}
              </div>
              <div className={styles.readingImage}>
                {reading.cover ? <Image src={reading.cover} alt={reading.imageAlt || reading.title} width={180} height={255} sizes="180px" unoptimized={!canOptimizePublicImage(reading.cover)} /> : <span>{language === "fr" ? "Un livre à partager" : "A book worth sharing"}</span>}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.entry} id="start">
        <div className={styles.wrap}>
          <div className={styles.entryPanel}>
            <div>
              <h2>{t.welcome}</h2><p>{t.welcomeText}</p>
              <details><summary>{t.guideTitle}</summary><p>{t.guideText}</p></details>
            </div>
            <a className={`${styles.button} ${styles.green}`} href={`${appUrl}/register?lang=${language}`}>{t.welcomeCTA} →</a>
          </div>
        </div>
      </section>
    </div>
  );
}
