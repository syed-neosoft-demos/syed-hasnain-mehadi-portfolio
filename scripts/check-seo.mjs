import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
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

function loadDataModule(path) {
  const code = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const sandbox = { exports: {}, URL };
  vm.runInNewContext(code, sandbox);
  return sandbox.exports;
}

const { projects } = loadDataModule("src/lib/profile.ts");
const { projectPath, getLiveProjectUrls } = loadDataModule("src/lib/projects.ts");
assert.equal(new Set(projects.map((project) => project.id)).size, projects.length);

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [
      key,
      value,
    ]),
  );
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
  })[character]);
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
assert.match(meta("robots"), /max-image-preview:large/);
assert.match(html, /<html[^>]*lang="en-IN"/);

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
assert.equal((sitemap.match(/<loc>/g) || []).length, projects.length + 1);
assert.doesNotMatch(sitemap, /<loc>[^<]*#/);

const projectList = graph.find((item) => item["@type"] === "ItemList");
assert.equal(projectList.numberOfItems, projects.length);
assert.equal(projectList.itemListElement.length, projects.length);
const titles = new Set([html.match(/<title>(.*?)<\/title>/s)?.[1]]);
const descriptions = new Set([meta("description")]);
const canonicalUrls = new Set([expectedUrl]);

for (const [index, project] of projects.entries()) {
  const path = projectPath(project);
  const url = new URL(path, expectedUrl).href;
  const projectHtml = readFileSync(`out${path}.html`, "utf8");
  const projectVisibleHtml = projectHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const projectMetas = [...projectHtml.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const projectMeta = (name) => projectMetas.find((item) => item.name === name || item.property === name)?.content;
  const canonical = [...projectHtml.matchAll(/<link\b[^>]*>/g)]
    .map(([tag]) => attributes(tag))
    .filter((item) => item.rel === "canonical");
  const title = projectHtml.match(/<title>(.*?)<\/title>/s)?.[1];
  assert.ok(title?.includes(escapeHtml(project.name)), `${path}: missing project title`);
  assert.ok(title.includes(person.name), `${path}: missing author in title`);
  assert.ok(!titles.has(title), `${path}: duplicate title`);
  titles.add(title);
  assert.ok(projectMeta("description")?.includes(escapeHtml(project.company)));
  assert.ok(!descriptions.has(projectMeta("description")), `${path}: duplicate description`);
  descriptions.add(projectMeta("description"));
  assert.equal(canonical.length, 1, `${path}: expected exactly one canonical`);
  assert.equal(canonical[0].href, url, `${path}: canonical points to the wrong page`);
  assert.ok(!canonicalUrls.has(url));
  canonicalUrls.add(url);
  assert.equal(projectMeta("og:url"), url);
  assert.equal(projectMeta("og:locale"), "en_IN");
  assert.equal(projectMeta("twitter:card"), "summary_large_image");
  assert.equal(projectMeta("og:image"), socialUrl.href);
  assert.equal(projectMeta("twitter:image"), socialUrl.href);
  assert.equal(projectMeta("og:description"), projectMeta("description"));
  assert.equal(projectMeta("twitter:description"), projectMeta("description"));
  assert.match(projectMeta("robots"), /index, follow/);
  assert.doesNotMatch(projectMeta("robots"), /noindex|nofollow/);
  assert.match(projectMeta("viewport"), /width=device-width/);
  assert.match(projectHtml, /<html[^>]*lang="en-IN"/);
  assert.equal((projectVisibleHtml.match(/<h1\b/g) || []).length, 1);
  assert.ok(projectVisibleHtml.includes(escapeHtml(project.description)), `${path}: overview missing from initial HTML`);
  for (const technology of project.technologies) assert.ok(projectVisibleHtml.includes(escapeHtml(technology)));
  assert.ok(projectVisibleHtml.includes('href="/#work"'), `${path}: missing link back to projects`);
  assert.ok(visibleHtml.includes(`href="${path}"`), `${path}: homepage must link to the project without JavaScript`);
  assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${path}: missing from sitemap`);

  const projectJsonLd = [...projectHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .find(([, attrs]) => attributes(attrs).type === "application/ld+json");
  assert.ok(projectJsonLd, `${path}: missing server-rendered JSON-LD`);
  const projectGraph = JSON.parse(projectJsonLd[2])["@graph"];
  const projectPage = projectGraph.find((item) => item["@type"] === "WebPage");
  const work = projectGraph.find((item) => item["@type"] === "CreativeWork");
  const breadcrumb = projectGraph.find((item) => item["@type"] === "BreadcrumbList");
  assert.equal(projectPage.url, url);
  assert.equal(work.name, project.name);
  assert.equal(work.description, project.description);
  assert.deepEqual(work.keywords, Array.from(project.technologies));
  assert.equal(work.contributor["@id"], person["@id"]);
  assert.equal(projectPage.mainEntity["@id"], work["@id"]);
  assert.equal(projectPage.breadcrumb["@id"], breadcrumb["@id"]);
  assert.deepEqual(breadcrumb.itemListElement.map((item) => item.item), [expectedUrl, url]);
  assert.match(projectVisibleHtml, /aria-label="Breadcrumb"/);
  assert.equal(projectList.itemListElement[index].position, index + 1);
  assert.equal(projectList.itemListElement[index].item["@id"], work["@id"]);
  for (const liveUrl of getLiveProjectUrls(project)) {
    assert.ok(projectVisibleHtml.includes(`href="${escapeHtml(liveUrl)}"`), `${path}: missing live URL`);
    assert.ok(projectPage.relatedLink.includes(liveUrl));
  }
}

// Incomplete future edits must not create empty or unsafe outbound links.
assert.deepEqual(Array.from(getLiveProjectUrls({ liveProjectUrl: undefined })), []);
assert.deepEqual(Array.from(getLiveProjectUrls({ liveProjectUrl: ["", " ", "javascript:alert(1)", "https://user:password@example.org/"] })), []);
assert.deepEqual(Array.from(getLiveProjectUrls({ liveProjectUrl: [" https://example.org/ ", "https://example.org/"] })), ["https://example.org/"]);

const googleVerificationFiles = readdirSync("public")
  .filter((filename) => /^google[a-f\d]+\.html$/.test(filename));
assert.ok(googleVerificationFiles.includes("googleb007e09e91d6b98d.html"));
for (const filename of googleVerificationFiles) {
  const verificationSource = readFileSync(`public/${filename}`);
  const verificationExport = readFileSync(`out/${filename}`);
  assert.equal(verificationSource.toString().trim(), `google-site-verification: ${filename}`);
  assert.ok(verificationSource.equals(verificationExport), `${filename} must be exported byte-for-byte`);
}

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
  `SEO checks passed for the homepage and ${projects.length} project pages: unique metadata, canonicals, crawlable links, project and breadcrumb schemas, sitemap coverage, robots, social preview, 404 handling, and domain portability.`,
);
console.log(
  `Google verification check passed: ${googleVerificationFiles.length} verification files are available at the export root without modification.`,
);
