import test from "node:test";
import assert from "node:assert/strict";
import {isRecentFirstReadsRelease,hasAcknowledgedRelease,acknowledgeRelease,isFirstReadsReadingLink} from "../app/lib/firstReadsReleaseIndicatorV1.ts";
const start=Date.parse("2026-11-25T08:49:02.000Z");
const one={serialNumber:1,authorizedAt:new Date(start).toISOString()};
test("display at authorization and remain eligible after 36 hours or a week",()=>{
  assert.equal(isRecentFirstReadsRelease(one,start-1),false);
  assert.equal(isRecentFirstReadsRelease(one,start),true);
  assert.equal(isRecentFirstReadsRelease(one,start+36*3600000),true);
  assert.equal(isRecentFirstReadsRelease(one,start+7*86400000),true);
});
test("persistent acknowledgement is per book and serial, including legacy records",()=>{
  const id="6b031e6fa85e87384e4e27a5",other="1234567890abcdef12345678";
  const m=new Map(),storage={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};
  m.set("ns.firstReads.read.v1:"+id,JSON.stringify({serialNumber:1,until:start}));
  assert.equal(hasAcknowledgedRelease(id,1,storage),true);
  assert.equal(hasAcknowledgedRelease(other,1,storage),false);
  assert.equal(hasAcknowledgedRelease(id,2,storage),false);
  assert.equal(acknowledgeRelease(id,2,storage),true);
  assert.equal(acknowledgeRelease(id,1,storage),false);
  assert.equal(hasAcknowledgedRelease(id,2,storage),true);
  assert.equal(hasAcknowledgedRelease(id,3,storage),false);
});
test("blocked storage does not throw",()=>{
  const storage={getItem(){throw Error("blocked")},setItem(){throw Error("blocked")}};
  assert.equal(hasAcknowledgedRelease("6b031e6fa85e87384e4e27a5",1,storage),false);
  assert.equal(acknowledgeRelease("6b031e6fa85e87384e4e27a5",1,storage),false);
});
test("no release, invalid date, or chapter-one-only metadata cannot show the icon",()=>{
  for(const r of [null,{...one,serialNumber:0},{...one,authorizedAt:"invalid"}])assert.equal(isRecentFirstReadsRelease(r,start),false);
});

import {queenAminaPublicStoryId,queenAminaPublicReadingUrl} from "../app/lib/firstReadsApprovedBooks.ts";
test("staging points exclusively to the staging authorized edition; production remains unchanged",()=>{
  const id=process.env.RENDER_SERVICE_ID, name=process.env.RENDER_SERVICE_NAME;
  try {
    process.env.RENDER_SERVICE_ID="srv-dbi96qjbc2fs73af0i80";
    delete process.env.RENDER_SERVICE_NAME;
    assert.equal(queenAminaPublicStoryId(),"6b015cd165e47e1c7a8b31f5");
    assert.equal(queenAminaPublicReadingUrl("https://app.nextscenes.org"),"https://staging.nextscenes.org/reader-view?storyId=6b015cd165e47e1c7a8b31f5&openBook=1");
    process.env.RENDER_SERVICE_ID="srv-d62fm2onputs73b2dr7g";
    assert.equal(queenAminaPublicStoryId(),"6b031e6fa85e87384e4e27a5");
    assert.equal(queenAminaPublicReadingUrl("https://app.nextscenes.org"),"https://app.nextscenes.org/reader-view?storyId=6b031e6fa85e87384e4e27a5&openBook=1");
  } finally {
    if(id===undefined)delete process.env.RENDER_SERVICE_ID;else process.env.RENDER_SERVICE_ID=id;
    if(name===undefined)delete process.env.RENDER_SERVICE_NAME;else process.env.RENDER_SERVICE_NAME=name;
  }
});

test("all links to the exact approved edition acknowledge; other destinations do not",()=>{
  const id="6b015cd165e47e1c7a8b31f5";
  const approved="https://staging.nextscenes.org/reader-view?storyId="+id+"&openBook=1";
  assert.equal(isFirstReadsReadingLink(approved,approved,id),true);
  assert.equal(isFirstReadsReadingLink(approved+"&lang=fr",approved,id),true);
  for(const candidate of [
    approved.replace("staging.nextscenes.org","app.nextscenes.org"),
    approved.replace("staging.nextscenes.org","example.com"),
    approved.replace("/reader-view","/my-projects"),
    approved.replace(id,"6b031e6fa85e87384e4e27a5"),
    approved.replace("&openBook=1",""),
    "javascript:alert(1)"
  ])assert.equal(isFirstReadsReadingLink(candidate,approved,id),false);
});
