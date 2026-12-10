import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

// Verify the exported files consumed by Render and crawlers, not React internals.
const html = readFileSync("out/index.html", "utf8");
const notFound = readFileSync("out/404.html", "utf8");
const robots = readFileSync("out/robots.txt", "utf8");
const sitemap = readFileSync("out/sitemap.xml", "utf8");
const expectedUrl =
  new URL(process.env.SITE_URL || "https://syed-hasnain-mehadi.onrender.com/")
    .origin + "/";

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [
      key,
      value,
    ]),
  );
}

const metas = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) =>
  attributes(tag),
);
const meta = (name) =>
  metas.find((item) => item.name === name || item.property === name)?.content;
const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) =>
  attributes(tag),
);
assert.equal(
  new URL(links.find((item) => item.rel === "canonical")?.href).href,
  expectedUrl,
);
assert.match(html, /<title>Syed Hasnain Mehadi/);
assert.match(meta("description"), /Syed Hasnain Mehadi.*NeoSOFT.*Mumbai/);
assert.equal(new URL(meta("og:url")).href, expectedUrl);
assert.equal(meta("og:locale"), "en_IN");
assert.equal(meta("twitter:card"), "summary_large_image");
assert.match(meta("robots"), /index, follow/);
assert.doesNotMatch(meta("robots"), /noindex|nofollow/);
assert.match(meta("googlebot"), /max-image-preview:large/);

for (const [envName, metaName] of [
  ["GOOGLE_SITE_VERIFICATION", "google-site-verification"],
  ["BING_SITE_VERIFICATION", "msvalidate.01"],
]) {
  if (process.env[envName]) assert.equal(meta(metaName), process.env[envName]);
}

const socialUrl = new URL(meta("og:image"));
assert.equal(socialUrl.origin, new URL(expectedUrl).origin);
assert.equal(socialUrl.pathname, "/social-card.png");
assert.equal(meta("og:image:width"), "1200");
assert.equal(meta("og:image:height"), "630");
assert.equal(meta("og:image:type"), "image/png");
assert.equal(
  new URL(meta("twitter:image")).origin,
  new URL(expectedUrl).origin,
);
const png = readFileSync(`out${socialUrl.pathname}`);
assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);

const jsonLdTag = [
  ...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g),
].find(([, attrs]) => attributes(attrs).type === "application/ld+json");
assert.ok(jsonLdTag, "Structured profile must be included in the initial HTML");
const graph = JSON.parse(jsonLdTag[2])["@graph"];
const person = graph.find((item) => item["@type"] === "Person");
const page = graph.find((item) => item["@type"] === "ProfilePage");
const website = graph.find((item) => item["@type"] === "WebSite");
assert.equal(person.name, "Syed Hasnain Mehadi");
assert.equal(person.identifier, "syed-hasnain-mehadi");
assert.equal(person.url, expectedUrl);
assert.equal(person["@id"], `${expectedUrl}#syed-hasnain-mehadi`);
assert.equal(page.mainEntity["@id"], person["@id"]);
assert.equal(page.isPartOf["@id"], website["@id"]);
assert.equal(person.worksFor.name, "NeoSOFT");
assert.ok(
  person.sameAs.includes("https://www.linkedin.com/in/syed-hasnain-mehadi/"),
);
assert.ok(person.knowsAbout.includes("TypeScript"));
assert.equal(person.alumniOf.length, 2);
assert.equal(person.hasCredential.length, 4);
assert.ok(
  !person.image,
  "Do not represent a social card or logo as a portrait",
);

// Content remains discoverable without executing the client-side JavaScript.
const visibleHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
for (const content of [
  "Syed Hasnain",
  "Mehadi",
  "NeoSOFT",
  "CEDCOSS",
  "Websultanate",
  "TypeScript",
  "Hubblehox",
  "Master of Computer Applications",
  "Bachelor of Computer Applications",
])
  assert.ok(
    visibleHtml.includes(content),
    `${content} missing from initial HTML`,
  );
assert.equal((visibleHtml.match(/<h1\b/g) || []).length, 1);
assert.doesNotMatch(notFound, /id="profile-structured-data"/);
assert.match(notFound, /name="robots" content="noindex"/);

assert.match(robots, /User-Agent: \*/i);
assert.match(robots, /Allow: \/(?:\r?\n|$)/i);
assert.ok(robots.includes(`Sitemap: ${expectedUrl}sitemap.xml`));
assert.doesNotMatch(robots, /Disallow: \/(?:\r?\n|$)/i);
assert.ok(sitemap.includes(`<loc>${expectedUrl}</loc>`));
assert.equal((sitemap.match(/<loc>/g) || []).length, 1);
assert.doesNotMatch(sitemap, /<loc>[^<]*#/);

const googleVerificationFile = "googleb007e09e91d6b98d.html";
const verificationSource = readFileSync(`public/${googleVerificationFile}`);
const verificationExport = readFileSync(`out/${googleVerificationFile}`);
assert.equal(
  verificationSource.toString().trim(),
  `google-site-verification: ${googleVerificationFile}`,
);
assert.ok(
  verificationSource.equals(verificationExport),
  "Google verification file must be exported byte-for-byte",
);

// Exercise the domain setting without rebuilding or relying on the current host.
const siteCode = ts.transpileModule(readFileSync("src/lib/site.ts", "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
function loadSite(value) {
  const sandbox = { exports: {}, process: { env: { SITE_URL: value } }, URL };
  vm.runInNewContext(siteCode, sandbox);
  return sandbox.exports;
}
assert.equal(
  loadSite(undefined).siteUrl.href,
  "https://syed-hasnain-mehadi.onrender.com/",
);
const movedSite = loadSite("https://syed-hasnain-mehadi.example.org");
assert.equal(
  movedSite.siteUrl.href,
  "https://syed-hasnain-mehadi.example.org/",
);
assert.equal(
  movedSite.absoluteUrl("/sitemap.xml"),
  "https://syed-hasnain-mehadi.example.org/sitemap.xml",
);
assert.equal(movedSite.profileSlug, "syed-hasnain-mehadi");
for (const invalid of [
  "not-a-url",
  "http://example.org",
  "https://example.org/path",
  "https://user:password@example.org/",
  "https://example.org/?query=1",
  "https://example.org/#section",
  "ftp://example.org/",
])
  assert.throws(
    () => loadSite(invalid),
    `Invalid SITE_URL accepted: ${invalid}`,
  );

console.log(
  "SEO checks passed: metadata, canonical URLs, identity graph, crawlable content, robots, sitemap, PNG preview, 404 handling, and domain portability.",
);
console.log(
  "Google verification check passed: original verification file is available at the export root without modification.",
);
