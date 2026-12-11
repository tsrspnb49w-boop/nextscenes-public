// Fast source-level guard. Rendered canonical tags must also be checked on staging.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
const pairs = [
  [
    "/founding-writers-pilot",
    "/fr/pilote-auteurs-fondateurs"
  ],
  [
    "/privacy",
    "/fr/privacy"
  ],
  [
    "/terms",
    "/fr/terms"
  ],
  [
    "/writer-rights",
    "/fr/droits-des-auteurs"
  ],
  [
    "/publication-benefit-sharing",
    "/fr/publication-partage-benefices"
  ],
  [
    "/contributor-policy",
    "/fr/politique-contributeurs"
  ],
  [
    "/illustration-upload-policy",
    "/fr/politique-illustrations-televersements"
  ],
  [
    "/plain-language-terms",
    "/fr/conditions-simples"
  ],
  [
    "/ai-principles",
    "/fr/principes-ia"
  ],
  [
    "/data-deletion",
    null
  ]
];
function read(rel) { return fs.readFileSync(path.join(root,rel),"utf8"); }
function metadata(rel) {
  const source = ts.createSourceFile(rel, read(rel), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  for (const node of source.statements) {
    if (!ts.isVariableStatement(node)) continue;
    for (const d of node.declarationList.declarations) if (d.name.getText(source) === "metadata") return {source, init:d.initializer};
  }
  return {source, init:undefined};
}
function prop(obj, key, source) {
  if (!obj || !ts.isObjectLiteralExpression(obj)) return undefined;
  return obj.properties.find(p=>ts.isPropertyAssignment(p) && p.name.getText(source).replace(/['"]/g,"")===key)?.initializer;
}
function value(node) { return node && ts.isStringLiteral(node) ? node.text : undefined; }
const {source:layoutSource,init:layout} = metadata("app/layout.tsx");
assert(layout && ts.isObjectLiteralExpression(layout), "Root metadata must contain shared defaults only");
for (const key of ["alternates","openGraph","robots"]) assert(!prop(layout,key,layoutSource),"Do not inherit route-specific "+key+" from root layout");
let count=0;
for (const [en,fr] of pairs) for (const route of [en,fr].filter(Boolean)) {
  const rel="app"+route+"/page.tsx";
  const {source,init}=metadata(rel);
  assert(init && ts.isCallExpression(init) && init.expression.getText(source)==="buildMetadata",rel+" must use buildMetadata");
  const obj=init.arguments[0];
  assert.equal(value(prop(obj,"path",source)),route,rel+" canonical path");
  assert.equal(value(prop(obj,"locale",source)),route===fr?"fr":"en",rel+" locale");
  if (fr) {
    const langs=prop(obj,"languages",source);
    assert.equal(value(prop(langs,"en",source)),en,rel+" English alternate");
    assert.equal(value(prop(langs,"fr",source)),fr,rel+" French alternate");
  }
  count++;
}
// Flag new bare metadata objects on route pages/layouts: they bypass shared canonical logic.
function walk(dir) {
  for (const e of fs.readdirSync(dir,{withFileTypes:true})) {
    const abs=path.join(dir,e.name);
    if (e.isDirectory()) walk(abs);
    else if (/^(page|layout)\.tsx?$/.test(e.name)) {
      const rel=path.relative(root,abs).split(path.sep).join("/");
      if (rel==="app/layout.tsx") continue;
      const {init}=metadata(rel);
      if (init && ts.isObjectLiteralExpression(init)) assert.fail(rel+" uses bare metadata; review canonical, locale and indexing policy");
    }
  }
}
walk(path.join(root,"app"));
console.log("SEO source guard passed: "+count+" corrected route configurations; root and route metadata guard checked.");
