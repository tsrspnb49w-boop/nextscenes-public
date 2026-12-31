// SEO-002: evaluate the actual curated link selector using the existing TypeScript dependency.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
const read = rel => fs.readFileSync(path.join(root, rel), "utf8");
function load(rel, imports = {}) {
  const code = ts.transpileModule(read(rel), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX } }).outputText;
  const exports = {};
  vm.runInNewContext(code, { exports, require: name => {
    if (name in imports) return imports[name];
    throw new Error("Unexpected import: " + name);
  } }, { filename: rel });
  return exports;
}
const catalogue = load("app/lib/seoPublishedBooks.ts");
// Exercise the actual header locale helpers against every published edition.
// A dedicated book-page link is not enough if the global language switch is wrong.
const navSource = read("components/SiteNav.tsx");
const helperStart = navSource.indexOf("function normalizePath(");
const helperEnd = navSource.indexOf("export default function SiteNav(");
assert(helperStart >= 0 && helperEnd > helperStart, "SiteNav locale helpers missing");
const navCode = ts.transpileModule(navSource.slice(helperStart, helperEnd), {
  compilerOptions: { target: ts.ScriptTarget.ES2020 },
}).outputText;
const navRoutes = vm.runInNewContext(navCode + "\n({toEnglishPath,toFrenchPath});", {}, { filename: "SiteNav-locale-helpers" });
let editionRoutes = 0;
for (const locale of ["en", "fr"]) {
  for (const book of catalogue.publicPublishedBooks[locale]) {
    const other = catalogue.publicPublishedBooks[locale === "en" ? "fr" : "en"].find(item => item.href === book.alternateHref);
    assert(other && other.alternateHref === book.href, "Missing reciprocal edition: " + book.id);
    const switchLanguage = locale === "en" ? navRoutes.toFrenchPath : navRoutes.toEnglishPath;
    assert.equal(switchLanguage(book.href), book.alternateHref, "Header language menu routes to wrong edition: " + book.id);
    assert.equal(switchLanguage(book.href + "/"), book.alternateHref, "Header language menu mishandles trailing slash: " + book.id);
    editionRoutes++;
  }
}
assert.equal(navRoutes.toFrenchPath("/books/didie"), "/fr/books/didie");
assert.equal(navRoutes.toEnglishPath("/fr/books/didie"), "/books/didie");
console.log("Published edition language-menu guard passed: " + (editionRoutes + 2) + " reciprocal route checks.");

const { getLiteraryLinks, getLiteraryWriterHref } = load("components/LiteraryDiscoveryLinks.tsx", {
  "next/link": {}, "next/image": {}, "react/jsx-runtime": {}, "@/app/lib/seoPublishedBooks": catalogue,
});
let pages = 0, links = 0;
for (const locale of ["en", "fr"]) {
  const prefix = locale === "fr" ? "/fr" : "";
  const books = catalogue.publicPublishedBooks[locale];
  const routes = new Set([...books.map(book => book.href), prefix + "/books/didie", prefix + "/books", prefix + "/first-reads/explore", prefix + "/first-reads/books/queen-amina"]);
  const sources = [...books.map(book => [book.id.replace(/-(en|fr)$/, ""), book.href]), ["didie", prefix + "/books/didie"], ["queen-amina", prefix + "/first-reads/books/queen-amina"], ["catalogue", prefix + "/books"], ["first-reads", prefix + "/first-reads/explore"]];
  for (const [id, source] of sources) {
    const found = getLiteraryLinks(locale, id);
    assert(found.length >= 2, "Missing related links for " + source);
    const expectedWriter = ["catalogue", "first-reads"].includes(id) ? null : (locale === "fr" ? "/fr/auteurs" : "/writers");
    assert.equal(getLiteraryWriterHref(locale, id), expectedWriter, "Invalid writing invitation: " + source);
    if (expectedWriter) assert(fs.existsSync(path.join(root, "app", expectedWriter, "page.tsx")), "Missing writer destination: " + expectedWriter);
    const seen = new Set();
    for (const link of found) {
      assert(routes.has(link.href), "Unexpected or cross-language target: " + link.href);
      assert.notEqual(link.href, source, "Self link: " + source);
      assert(!seen.has(link.href), "Duplicate target: " + link.href);
      assert(link.title && link.note, "Descriptive title and note required");
      if (link.cover) {
        assert(link.cover.startsWith("/images/"), "Cover must be a local approved asset");
        assert(fs.existsSync(path.join(root, "public", link.cover)), "Missing cover: " + link.cover);
      }
      seen.add(link.href);
      links++;
    }
    if (id.startsWith("ugo-")) for (const peer of books.filter(book => book.id.startsWith("ugo-") && book.href !== source)) assert(seen.has(peer.href), "Missing Ugo peer");
    if (id === "a-place-in-the-sun" || id === "didie" || id === "catalogue") assert(seen.has(prefix + "/first-reads/books/queen-amina"), "Missing Queen Amina bridge");
    if (id === "queen-amina") assert(seen.has(prefix + "/books/a-place-in-the-sun"), "Missing same-author bridge");
    pages++;
  }
}
for (const [file, marker] of [
  ["components/SeoPublishedBookPages.tsx", 'current="catalogue"'],
  ["components/SeoPublishedBookPages.tsx", "current={book.id.replace"],
  ["components/DidieBookPage.tsx", 'current="didie"'],
  ["components/APlaceInTheSunBookPage.tsx", 'current="a-place-in-the-sun"'],
  ["components/QueenAminaBookPage.tsx", 'current="queen-amina"'],
  ["components/FirstReadsExploreCollection.tsx", 'current="first-reads"'],
]) assert(read(file).includes(marker), "Missing rendered section: " + file);
assert(read("components/LiteraryDiscoveryLinks.tsx").includes("<Link href={link.href}"), "Links must be crawlable anchors");
assert(read("components/LiteraryDiscoveryLinks.tsx").includes("<Link href={writerHref}"), "Writing invitation must be a crawlable anchor");
console.log("SEO-002 literary links guard passed: " + pages + " page contexts, " + links + " contextual links.");

// SEO-004: all seven concise-profile titles have localized editorial reading guides.
let guides = 0;
for (const locale of ["en", "fr"]) {
  const books = catalogue.publicPublishedBooks[locale];
  for (const book of books) {
    const description = catalogue.publishedBookSearchDescription(book);
    assert(description.startsWith(book.summary), "Original summary lost: " + book.id);
    if (book.id.startsWith("a-place-in-the-sun-")) {
      assert(!book.readingGuide, "Do not alter the existing full literary presentation");
      continue;
    }
    assert(book.readingGuide?.category && book.readingGuide.introduction, "Missing reading guide: " + book.id);
    assert.equal(book.readingGuide.questions.length, 2, "Expected two discussion questions: " + book.id);
    assert(book.readingGuide.questions.every(q => q.endsWith("?")), "Discussion prompts must be questions: " + book.id);
    assert(description.includes(book.themes), "Missing discovery copy: " + book.id);
    const other = catalogue.publicPublishedBooks[locale === "en" ? "fr" : "en"].find(item => item.href === book.alternateHref);
    assert(other?.readingGuide && other.alternateHref === book.href, "Missing reciprocal bilingual guide: " + book.id);
    assert.notEqual(other.readingGuide.introduction, book.readingGuide.introduction, "Guide not localized: " + book.id);
    guides++;
  }
}
assert.equal(guides, 14);
assert(read("components/SeoPublishedBookPages.tsx").includes("book.readingGuide.questions.map"), "Reading guide must be rendered on the public profile");
for (const file of ["app/books/[slug]/page.tsx", "app/fr/books/[slug]/page.tsx"]) {
  const source = read(file);
  assert(source.includes("description: publishedBookSearchDescription(book)"), "Missing localized search copy: " + file);
  assert(/title: book\.title.*book\.author.*book\.readingGuide\?\.category/.test(source), "Search title identity and category must remain explicit: " + file);
}
console.log("SEO-004 reading guide guard passed: " + guides + " bilingual page contexts.");


 // Young Readers: preserve bilingual discoverability and the public preview boundary.
 const youngReadersSource = read("components/YoungReadersCollection.tsx");
 const youngReadersHome = read("components/PublicHomepageV2.tsx");
 for (const locale of ["en", "fr"]) {
   const ugo = catalogue.publicPublishedBooks[locale].filter(book => book.id.startsWith("ugo-"));
   assert.equal(ugo.length, 5, "Five Ugo storybook families required");
   const birthdays = ugo.find(book => book.id.startsWith("ugo-birthdays-"));
   assert.equal(birthdays?.bookLanguage, locale, "Two Birthdays editions must match their catalogue language");
   assert.equal(birthdays.amazonSearchUrl, locale === "fr" ? "https://www.amazon.com/dp/B0HYGYWZQF" : "https://www.amazon.com/dp/B0HYHDZT83");
   assert.equal(birthdays.title, locale === "fr" ? "Ugo et ses amis : Deux anniversaires" : "Ugo and Her Friends: Two Birthdays");
   assert.equal(birthdays.cover, "/images/covers/featured-flat/ugo-two-birthdays-" + locale + ".webp");
   const adja = ugo.find(book => book.id.startsWith("ugo-adja-"));
   assert.equal(adja?.bookLanguage, locale, "Adja editions must match their catalogue language");
   assert.equal(adja.amazonSearchUrl, locale === "fr" ? "https://www.amazon.com/dp/B0HX4BVB5P" : "https://www.amazon.com/dp/B0HX2YZN81");
   assert.equal(adja.title, locale === "fr" ? "Ugo et son amie Adja : La Coupe du samedi" : "Ugo and Her Friend, Adja: The Saturday Cup");
   assert.equal(adja.cover, locale === "fr" ? "/images/covers/featured-flat/ugo-et-son-amie-adja.webp" : "/images/covers/featured-flat/ugo-and-her-friend-adja.webp");
   assert.equal(ugo.filter(book => book.id.startsWith("ugo-dog-")).length, 1);
   for (const book of ugo) assert(catalogue.publicPublishedBooks[locale === "en" ? "fr" : "en"].some(other => other.href === book.alternateHref), "Missing alternate edition");
 }
 assert(youngReadersSource.includes('const hasPreview = book.id.startsWith("ugo-dog-")'));
 assert(youngReadersSource.includes('youngReaders=ugo-pet-dog-" + locale'));
 assert(youngReadersSource.includes('/young-readers/ugo-pet-dog-fr/cover.webp'));
 assert(youngReadersSource.includes('ugoWorkbookHref(fr ? "en" : "fr")'));
 assert(youngReadersSource.includes('/young-readers/ugo-pet-dog-en/page-01.webp'));
 assert(youngReadersSource.includes('const isBirthdays = book.id.startsWith("ugo-birthdays-")'));
 assert(youngReadersSource.includes('Not yet available') && youngReadersSource.includes('Non encore disponible'));
 assert(!youngReadersSource.includes('youngReaders=ugo-birthdays'), "Do not link unreleased workbooks");
 assert(youngReadersSource.includes('Coming Soon') && youngReadersSource.includes('Bientôt disponible'));
 assert(youngReadersSource.includes('href={book.alternateHref}') && youngReadersSource.includes('styles.editionLink'));
 const collectionIndex = youngReadersHome.indexOf('id="young-readers"');
 assert(collectionIndex > youngReadersHome.indexOf('QUEEN_AMINA_FIRST_READS.title') && collectionIndex < youngReadersHome.indexOf('id="community"'), "Young Readers must follow Queen Amina and precede Community");
 assert(read("components/YoungReadersCollection.module.css").includes("text-decoration:underline"));
 console.log("Young Readers bilingual collection and homepage placement guards passed.");
