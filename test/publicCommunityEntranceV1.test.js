"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
test("public navigation and compact preview use the same canonical entrance",()=>{
  const nav=read("components/SiteNav.tsx"),home=read("components/PublicHomepageV2.tsx"),preview=read("components/PublicCommunityPreviewV1.tsx");
  assert.ok(nav.includes('href: "/community", frHref: "/community", en: "Community"'));
  assert.ok(nav.includes('if (link.href === "/community") return'));
  assert.ok(home.includes('<PublicCommunityPreviewV1 language={language} />'));
  assert.ok(!home.includes('<PublicCommunityThreadsV1'));
  assert.ok(preview.includes('href={`/community?lang=${language}`}'));
  assert.ok(preview.includes('.slice(0,3)'));
  assert.ok(preview.includes('fetch("/api/public-community"'));
  assert.ok(!preview.includes("/api/feedback/general"));
  assert.ok(!preview.includes('method:"POST"'));
});
test("canonical route keeps staging and production isolated and fails closed",()=>{
  const route=read("app/community/route.ts");
  const fn=route.match(/function communityAppOrigin\(\)\{[\s\S]*?\n\}/);
  assert.ok(fn);
  const probe=env=>vm.runInNewContext(fn[0]+"; communityAppOrigin()",{process:{env}});
  assert.equal(probe({RENDER_SERVICE_ID:"srv-dbi96qjbc2fs73af0i80"}),"https://staging.nextscenes.org");
  assert.equal(probe({RENDER_SERVICE_NAME:"nextscenes-public-staging"}),"https://staging.nextscenes.org");
  assert.equal(probe({RENDER_SERVICE_ID:"srv-d62fm2onputs73b2dr7g"}),"https://app.nextscenes.org");
  assert.equal(probe({}),"");
  assert.ok(route.includes('origin+"/community-conversations?tab=storyline&lang="+lang'));
  assert.ok(route.includes('get("lang")==="fr"?"fr":"en"'));
  assert.ok(route.includes('status:503'));
});
