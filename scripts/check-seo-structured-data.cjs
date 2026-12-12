const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm"), ts = require("typescript"), assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const read = rel => fs.readFileSync(path.join(root, rel), "utf8");
function load(rel, imports = {}) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(read(rel), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText,
    { exports, process: { env: { NEXT_PUBLIC_SITE_URL: "https://www.nextscenes.org" } }, require: name => { if (!(name in imports)) throw Error("Unexpected import: " + name); return imports[name]; } });
  return exports;
}
const catalogue = load("app/lib/seoPublishedBooks.ts"), seo = load("app/seo.ts"), first = load("app/lib/firstReadsApprovedBooks.ts");
const schema = load("app/lib/literaryStructuredData.ts", { "@/app/seo": seo, "@/app/lib/seoPublishedBooks": catalogue, "@/app/lib/firstReadsApprovedBooks": first });
const nodes = data => JSON.parse(schema.serializeLiteraryGraph(data))["@graph"];
const node = (data, type) => nodes(data).find(n => n["@type"] === type);
const check = (data, locale, route) => {
  const list = nodes(data), page = list.find(n => ["WebPage", "CollectionPage"].includes(n["@type"]));
  assert.equal(page.url, seo.absoluteUrl(route)); assert.equal(page.inLanguage, locale);
  assert.equal(page.isPartOf["@id"], seo.absoluteUrl("/") + "#website");
  assert.equal(new Set(list.map(n => n["@id"])).size, list.length);
  if (page.mainEntity) {
    assert(list.some(n => n["@id"] === page.mainEntity["@id"]));
    const crumb = node(data,"BreadcrumbList");
    assert.equal(crumb.itemListElement.at(-1).item,page.url);
    crumb.itemListElement.forEach((e,i)=>assert.equal(e.position,i+1));
  }
  const text = schema.serializeLiteraryGraph(data);
  assert(!/reader-view|storyId|my-projects|aggregateRating|priceCurrency|"offers"|"potentialAction"/.test(text), "Unsupported claims or internal reading route");
};
let count = 0;
for (const locale of ["en","fr"]) {
  const prefix = locale === "fr" ? "/fr" : "";
  const hg = schema.homepageGraph(locale);
  check(hg, locale, prefix || "/");
  assert.equal(node(hg,"Organization").name,"NextScenes");
  assert(fs.existsSync(path.join(root,"public/nextscenes-logo.png")));
  const cg = schema.publishedCatalogueGraph(locale);
  check(cg,locale,prefix+"/books");
  const items=node(cg,"ItemList").itemListElement;
  assert.equal(items.length,7);
  assert.deepEqual(items.map(i=>i.url), [seo.absoluteUrl(prefix+"/books/didie"),...Array.from(catalogue.publicPublishedBooks[locale],b=>seo.absoluteUrl(b.href))]);
  const fg=schema.firstReadsCatalogueGraph(locale);
  check(fg,locale,prefix+"/first-reads/books");
  assert.equal(node(fg,"ItemList").numberOfItems,1);
  assert.equal(node(fg,"ItemList").itemListElement[0].url,seo.absoluteUrl(prefix+"/first-reads/books/queen-amina"));
  for (const book of catalogue.publicPublishedBooks[locale]) {
    const g=schema.publishedBookGraph(book); check(g,locale,book.href);
    const b=node(g,"Book");
    assert.equal(b.name,book.title); assert.equal(b.author.name,book.author); assert.equal(b.inLanguage,book.bookLanguage||locale);
    assert.equal(b.isbn,book.isbn);
    assert.equal(b.publisher,undefined);
    assert.equal(b["@id"],seo.absoluteUrl((book.bookLanguage==="en"&&locale==="fr"?book.alternateHref:book.href)+"#book"));
    count++;
  }
  const d=schema.didieGraph(locale); check(d,locale,prefix+"/books/didie"); assert.equal(node(d,"Book").inLanguage,"en"); assert.equal(node(d,"Book")["@id"],seo.absoluteUrl("/books/didie#book"));
  const q=schema.queenAminaGraph(locale,"English description","Localized description"); check(q,locale,prefix+"/first-reads/books/queen-amina");
  assert.equal(node(q,"Book").author.name,"Kola King"); assert.equal(node(q,"Book").inLanguage,"en"); assert.equal(node(q,"Book")["@id"],seo.absoluteUrl("/first-reads/books/queen-amina#book"));
  count+=5;
}
assert(!schema.serializeLiteraryGraph({name:"</script>"}).includes("<"));
for (const [file,marker] of [
 ["app/page.tsx",'homepageGraph("en")'],["app/fr/page.tsx",'homepageGraph("fr")'],
 ["components/SeoPublishedBookPages.tsx","publishedCatalogueGraph(locale)"],["components/SeoPublishedBookPages.tsx","publishedBookGraph(book)"],
 ["app/books/didie/page.tsx",'didieGraph("en")'],["app/fr/books/didie/page.tsx",'didieGraph("fr")'],
 ["components/QueenAminaBookPage.tsx","queenAminaGraph(language"],["components/FirstReadsBookCollection.tsx","firstReadsCatalogueGraph(language)"]
]) { assert(read(file).includes(marker)); assert(read(file).includes("<LiteraryJsonLd")); }
console.log("SEO-005 structured data guard passed: "+count+" localized page contexts.");
