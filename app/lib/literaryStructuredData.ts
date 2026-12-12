// SEO-005: public bibliographic identification only; never expose manuscript data or imply book-action eligibility.
import { absoluteUrl } from "@/app/seo";
import { publicPublishedBooks, type PublicBook, type PublicBookLocale } from "@/app/lib/seoPublishedBooks";
import { QUEEN_AMINA_FIRST_READS } from "@/app/lib/firstReadsApprovedBooks";

type Node = Record<string, unknown>;
type Locale = PublicBookLocale;
type Crumb = { name: string; path: string };
const root = () => absoluteUrl("/");
const ref = (id: string) => ({ "@id": id });
const websiteId = () => root() + "#website";
const organizationId = () => root() + "#organization";
const pageId = (path: string) => absoluteUrl(path) + "#webpage";
const bookId = (path: string) => absoluteUrl(path) + "#book";
const local = (locale: Locale, path: string) => (locale === "fr" ? "/fr" : "") + path;
const home = (locale: Locale): Crumb => ({ name: locale === "fr" ? "Accueil" : "Home", path: locale === "fr" ? "/fr" : "/" });
const catalogue = (locale: Locale): Crumb => ({ name: locale === "fr" ? "Livres publiés" : "Published books", path: local(locale, "/books") });
const firstReads = (locale: Locale): Crumb => ({ name: locale === "fr" ? "Collection First Reads" : "First Reads Collection", path: local(locale, "/first-reads/books") });
const graph = (...nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });
function author(name: string): Node {
  return { "@type": "Person", "@id": root() + "#author-" + (name === "Kola King" ? "kola-king" : "goddy-oguzie"), name };
}
function breadcrumbs(path: string, items: Crumb[]): Node {
  return { "@type": "BreadcrumbList", "@id": absoluteUrl(path) + "#breadcrumb",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })) };
}
function webPage(locale: Locale, path: string, name: string, description?: string, mainEntity?: string, collection = false): Node {
  return { "@type": collection ? "CollectionPage" : "WebPage", "@id": pageId(path), url: absoluteUrl(path), name, inLanguage: locale,
    description, isPartOf: ref(websiteId()), ...(mainEntity ? { mainEntity: ref(mainEntity), breadcrumb: ref(absoluteUrl(path) + "#breadcrumb") } : {}) };
}
export function homepageGraph(locale: Locale) {
  const path = locale === "fr" ? "/fr" : "/";
  return graph(
    { "@type": "Organization", "@id": organizationId(), name: "NextScenes", url: root(), logo: absoluteUrl("/nextscenes-logo.png") },
    { "@type": "WebSite", "@id": websiteId(), name: "NextScenes", url: root(), inLanguage: ["en", "fr"], publisher: ref(organizationId()) },
    webPage(locale, path, "NextScenes")
  );
}
function literaryBook(path: string, title: string, name: string, cover: string, language: Locale, description: string, extra: Node = {}): Node {
  return { "@type": "Book", "@id": bookId(path), name: title, url: absoluteUrl(path), author: author(name), image: absoluteUrl(cover), inLanguage: language, description, ...extra };
}
export function publishedBookGraph(book: PublicBook) {
  // French presentations of English-only works describe the same book, not a new edition.
  const record = book.language === "fr" && book.bookLanguage === "en"
    ? publicPublishedBooks.en.find(item => item.href === book.alternateHref) || book : book;
  const node = literaryBook(record.href, record.title, record.author, record.cover, record.bookLanguage || record.language, record.summary, {
    ...(record.isbn ? { isbn: record.isbn } : {}), ...(record.pages ? { numberOfPages: record.pages } : {}),
    ...(record.format?.startsWith("Paperback") ? { bookFormat: "https://schema.org/Paperback" } : {}),
    ...(record.readingGuide ? { genre: record.readingGuide.category } : {}),
  });
  return graph(webPage(book.language, book.href, book.title, book.summary, bookId(record.href)),
    breadcrumbs(book.href, [home(book.language), catalogue(book.language), { name: book.title, path: book.href }]), node);
}
export function didieGraph(locale: Locale) {
  const path = local(locale, "/books/didie");
  const description = "A historical novel set in early twentieth-century Nigeria, exploring love, tradition, injustice, memory and destiny across generations.";
  return graph(webPage(locale, path, "The Story of Didie", locale === "en" ? description : "Présentation en français du roman historique de Goddy Oguzie. Livre disponible en anglais uniquement.", bookId("/books/didie")),
    breadcrumbs(path, [home(locale), catalogue(locale), { name: "The Story of Didie", path }]),
    literaryBook("/books/didie", "The Story of Didie", "Goddy Oguzie", "/images/books/didie/approved-front.webp", "en", description, { genre: "Historical fiction" }));
}
export function queenAminaGraph(locale: Locale, englishDescription: string, pageDescription: string) {
  const englishPath = "/first-reads/books/queen-amina", path = local(locale, englishPath);
  const book = QUEEN_AMINA_FIRST_READS;
  return graph(webPage(locale, path, book.title, pageDescription, bookId(englishPath)),
    breadcrumbs(path, [home(locale), firstReads(locale), { name: book.title, path }]),
    literaryBook(englishPath, book.title, book.author, book.cover, "en", englishDescription, { genre: "Historical fiction" }));
}
function collectionGraph(locale: Locale, entry: Crumb, items: Crumb[]) {
  const id = absoluteUrl(entry.path) + "#list";
  return graph(webPage(locale, entry.path, entry.name, undefined, id, true),
    breadcrumbs(entry.path, [home(locale), entry]),
    { "@type": "ItemList", "@id": id, numberOfItems: items.length, itemListElement: items.map((item, i) => ({
      "@type": "ListItem", position: i + 1, name: item.name, url: absoluteUrl(item.path)
    })) });
}
export function publishedCatalogueGraph(locale: Locale) {
  return collectionGraph(locale, catalogue(locale), [
    { name: "The Story of Didie", path: local(locale, "/books/didie") },
    ...publicPublishedBooks[locale].map(book => ({ name: book.title, path: book.href })),
  ]);
}
export function firstReadsCatalogueGraph(locale: Locale) {
  return collectionGraph(locale, firstReads(locale), [{ name: QUEEN_AMINA_FIRST_READS.title, path: local(locale, "/first-reads/books/queen-amina") }]);
}
export function serializeLiteraryGraph(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
