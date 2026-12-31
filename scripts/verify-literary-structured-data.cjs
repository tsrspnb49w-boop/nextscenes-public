// Validate the JSON-LD actually emitted by the built Next.js server, not only source helpers.
const assert = require("node:assert/strict");
const origin = process.env.LITERARY_TEST_ORIGIN || "http://localhost:3100";
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.nextscenes.org").replace(/\/+$/, "");
const routes = [];
const en = ["a-place-in-the-sun","ugo-and-the-butterfly-woman","ugo-and-her-pet-dog","ugo-and-her-friend-awa","ugo-and-her-friend-adja","ugo-and-her-friends-two-birthdays","the-trials-of-tarllus","reflections-of-the-wayfarer"];
const fr = ["a-place-in-the-sun","ugo-et-la-femme-papillon","ugo-et-son-petit-chien","ugo-et-son-amie-awa","ugo-and-her-friend-adja","ugo-et-ses-amis-deux-anniversaires","les-epreuves-de-tarllus","reflexions-dun-voyageur"];
for (const locale of ["en","fr"]) {
  const p = locale === "fr" ? "/fr" : "";
  routes.push({path:p||"/",locale,type:"home"},{path:p+"/books",locale,type:"catalogue",count:9},{path:p+"/first-reads/books",locale,type:"catalogue",count:1});
  for (const slug of locale==="en"?en:fr) routes.push({path:p+"/books/"+slug,locale,type:"book",bookLocale:slug==="a-place-in-the-sun"?"en":locale,bookPath:slug==="a-place-in-the-sun"?"/books/"+slug:p+"/books/"+slug,author:slug==="a-place-in-the-sun"?"Kola King":"Goddy Oguzie"});
  routes.push({path:p+"/books/didie",locale,type:"book",bookLocale:"en",bookPath:"/books/didie",author:"Goddy Oguzie"},
    {path:p+"/first-reads/books/queen-amina",locale,type:"book",bookLocale:"en",bookPath:"/first-reads/books/queen-amina",author:"Kola King"});
}
async function verify(r) {
  const response=await fetch(origin+r.path,{signal:AbortSignal.timeout(30000)});
  assert.equal(response.status,200,r.path+" HTTP response");
  const html=await response.text();
  const data=[...html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m=>JSON.parse(m[1]));
  const graphs=data.filter(d=>d["@context"]==="https://schema.org"&&Array.isArray(d["@graph"]));
  assert.equal(graphs.length,1,r.path+" literary graph");
  const nodes=graphs[0]["@graph"];
  const page=nodes.find(n=>["WebPage","CollectionPage"].includes(n["@type"]));
  assert.equal(page?.url,site+r.path,r.path+" page URL");
  assert.equal(page.inLanguage,r.locale,r.path+" page language");
  assert.equal(page.isPartOf["@id"],site+"/#website");
  const canonical=[...html.matchAll(/<link\b[^>]*>/gi)].find(m=>/\brel=["']canonical["']/i.test(m[0]));
  assert(canonical,r.path+" canonical missing");
  const canonicalHref=canonical[0].match(/\bhref=["']([^"']+)["']/i)?.[1];
  assert(canonicalHref,r.path+" canonical href missing");
  // Next.js may serialize the root URL without its equivalent trailing slash.
  assert.equal(r.path==="/"&&canonicalHref===site?site+"/":canonicalHref,site+r.path,r.path+" canonical URL");
  if(r.type==="home"){
    assert.equal(nodes.find(n=>n["@type"]==="Organization")?.name,"NextScenes");
    assert.equal(nodes.find(n=>n["@type"]==="WebSite")?.["@id"],site+"/#website");
  }else{
    const crumb=nodes.find(n=>n["@type"]==="BreadcrumbList");
    assert.equal(crumb.itemListElement.at(-1).item,site+r.path);
    assert(nodes.some(n=>n["@id"]===page.mainEntity["@id"]));
    if(r.type==="book"){
      const book=nodes.filter(n=>n["@type"]==="Book");
      assert.equal(book.length,1,r.path+" book identity");
      assert.equal(book[0]["@id"],site+r.bookPath+"#book");
      assert.equal(book[0].inLanguage,r.bookLocale);
      assert.equal(book[0].author.name,r.author);
      assert.equal(book[0].publisher,undefined);
    }else{
      const list=nodes.find(n=>n["@type"]==="ItemList");
      assert.equal(list.numberOfItems,r.count);
      assert.equal(list.itemListElement.length,r.count);
      for(const [i,item] of list.itemListElement.entries()){
        assert.equal(item.position,i+1);
        assert(item.url.startsWith(site+(r.locale==="fr"?"/fr/":"/")));
      }
    }
  }
  assert(!/reader-view|storyId|my-projects|aggregateRating|"offers"|"potentialAction"/.test(JSON.stringify(graphs[0])),r.path+" unsupported claims or internal routes");
  console.log("Rendered structured data passed:",r.path);
}
(async()=>{
  for(let i=0;i<routes.length;i+=3) await Promise.all(routes.slice(i,i+3).map(verify));
  console.log("Rendered SEO-005 validation passed: "+routes.length+" page contexts");
})().catch(e=>{console.error(e);process.exitCode=1;});
