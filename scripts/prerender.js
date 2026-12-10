// Runs after `vite build` (see "build" in package.json).
//
// The site is a single-page app: GitHub Pages only has one real page,
// dist/index.html, and React fills in the content and <head> tags in the
// browser. Link-preview bots (LinkedIn, iMessage, Slack…) never run
// JavaScript, so they'd only ever see that one generic page.
//
// This script writes a real HTML file for every page, e.g.
//   dist/projects/example-project/index.html
// Each is the normal app (same scripts, same empty #root) plus that page's
// <head> tags already filled in. Result:
//   - previews show the right title, description and image per page
//   - every page returns HTTP 200 (not the 404 fallback), so Google indexes it
//   - refreshing any page works
// dist/404.html is still written as the fallback for unknown URLs.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { headTags, pageUrl } from "../src/data/site.js";
import { pageMeta, projectPageMeta } from "../src/data/pageMeta.js";
import { projects } from "../src/data/projects.js";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");

// Fail the build loudly instead of silently shipping pages without tags.
const TITLE_TAG = /<title>.*?<\/title>/s;
if (!TITLE_TAG.test(template)) {
  throw new Error("prerender: no <title> in dist/index.html to replace");
}

/** Escape text for use inside HTML, so a title with " or & can't break the markup. */
const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

/** Same tag list <PageMeta> renders, as an HTML string. data-static-head lets
 *  main.jsx remove them once React takes over. */
const toHtml = (tags) =>
  tags
    .map(([tag, attrs, text]) => {
      const attrString = Object.entries(attrs)
        .map(([key, value]) => ` ${key}="${escapeHtml(value)}"`)
        .join("");
      return tag === "title"
        ? `<title data-static-head>${escapeHtml(text)}</title>`
        : `<${tag}${attrString} data-static-head />`;
    })
    .join("\n    ");

const pages = [
  ...Object.values(pageMeta),
  ...projects.map(projectPageMeta),
];

// 404.html: the fallback GitHub Pages serves for unknown URLs. Plain template,
// but with its <title> marked too, so React's "Project not found" title
// replaces it instead of sitting next to it.
await writeFile(
  new URL("404.html", dist),
  template.replace(TITLE_TAG, (tag) => tag.replace("<title>", "<title data-static-head>")),
);

for (const meta of pages) {
  const html = template.replace(TITLE_TAG, toHtml(headTags(meta)));
  // "/" → dist/index.html, "/projects/x" → dist/projects/x/index.html
  const dir = new URL(`.${meta.path === "/" ? "/" : `${meta.path}/`}`, dist);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), html);
}

// sitemap.xml: the list of pages Google should index. Submit it once in
// Google Search Console (it can't be auto-discovered: see the note below).
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((meta) => !meta.noindex)
  .map((meta) => `  <url><loc>${escapeHtml(pageUrl(meta.path))}</loc></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(new URL("sitemap.xml", dist), sitemap);
// No robots.txt: crawlers only read it from the domain root
// (samplegit.github.io/robots.txt), which this project site doesn't control.

console.log(`prerender: wrote ${pages.length} pages + 404.html + sitemap.xml`);
