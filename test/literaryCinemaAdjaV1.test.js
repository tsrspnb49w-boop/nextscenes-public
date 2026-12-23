const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = p => fs.readFileSync(path.join(__dirname, "..", p), "utf8");
const profile = read("components/SeoPublishedBookPages.tsx");
const trailer = read("components/LiteraryTrailer.tsx");

test("only the two approved Adja book profiles expose the literary trailer", () => {
  assert.match(profile, /book\.id === "ugo-adja-en" \|\| book\.id === "ugo-adja-fr"/);
  assert.equal((profile.match(/<LiteraryTrailer /g) || []).length, 1);
  assert.match(profile, /<LiteraryTrailer locale=\{book\.language\}/);
  assert.match(profile, /discover-adja-book/);
});
test("playback must be visitor initiated, same-origin and captioned", () => {
  assert.match(trailer, /useState\(false\)/);
  assert.match(trailer, /\{open && \(/);
  assert.match(trailer, /controls playsInline autoPlay preload="none"/);
  assert.match(trailer, /kind="captions"/);
  assert.doesNotMatch(trailer, /https?:\/\/|fetch\(|localStorage|sessionStorage|analytics/i);
  for (const locale of ["en", "fr"]) {
    assert.ok(trailer.includes('/literary-cinema/ugo-adja-' + locale + '.mp4'));
    const mp4 = fs.readFileSync(path.join(__dirname, "..", "public", "literary-cinema", "ugo-adja-" + locale + ".mp4"));
    assert.equal(mp4.toString("ascii", 4, 8), "ftyp");
    assert.ok(mp4.length > 100000 && mp4.length < 5000000);
    assert.match(read("public/literary-cinema/ugo-adja-" + locale + ".vtt"), /^WEBVTT\n/);
  }
});

test("both bilingual catalogue entry points lead to the featured cinema section", () => {
  const youngReaders = read("components/YoungReadersCollection.tsx");
  assert.match(profile, /book\.href \+ "#literary-cinema"/);
  assert.match(youngReaders, /isAdja && <Link[^>]+book\.href \+ "#literary-cinema"/);
  assert.match(trailer, /id="literary-cinema"/);
  assert.match(profile, /<LiteraryTrailer locale=\{book\.language\} \/>\}\s*<div className="ns-grid-3">/);
  for (const locale of ["en", "fr"]) {
    const poster = fs.readFileSync(path.join(__dirname, "..", "public", "literary-cinema", "ugo-adja-" + locale + ".jpg"));
    assert.equal(poster.subarray(0, 2).toString("hex"), "ffd8");
    assert.ok(poster.length < 150000);
  }
});
