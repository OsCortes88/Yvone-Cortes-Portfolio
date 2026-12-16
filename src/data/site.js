// Site-wide values for SEO and link previews.
// og:image / og:url / canonical must be full https:// URLs (LinkedIn, iMessage
// etc. fetch them from outside the site), so everything builds on SITE_URL.

/** No trailing slash. GitHub Pages hostnames are always lowercase. */
export const SITE_URL = "https://oscortes88.github.io/Yvone-Cortes-Portfolio";

export const SITE_NAME = "Yvone Cortes";

/** Profile links. Used on the Contact page and in the home page's structured data. */
export const socials = [
  { label: "YouTube", href: "https://www.youtube.com/@YourCinematicVisuals",     icon: "icons/youtube.svg",
},
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yvone-cortes/",     icon: "icons/linkedin.svg",
 },
];

/** Resume PDF in public/. Drop the file in as public/resume.pdf. */
export const RESUME_FILE = "resume.pdf";

/**
 * Link-preview images live in public/previews/ (public = stable URL, no build
 * hash). 1200x630 is the size LinkedIn/Slack/iMessage previews expect.
 */
export const DEFAULT_PREVIEW_IMAGE = "previews/home.png";

const { origin, pathname: basePath } = new URL(`${SITE_URL}/`); // basePath = "/Yvone-Cortes-Portfolio/"

/**
 * Turns anything we might pass as a URL into a full https:// URL:
 *   "https://i.ytimg.com/…"                  → unchanged
 *   "/Yvone-Cortes-Portfolio/assets/x.jpg"   → origin + path (imported assets already include the base)
 *   "/projects/x"                            → SITE_URL + "/projects/x" (router paths don't)
 *   "previews/home.png"                      → SITE_URL + "/previews/home.png" (files in public/)
 */
export const absoluteUrl = (pathOrUrl) => {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  if (pathOrUrl.startsWith(basePath)) return `${origin}${pathOrUrl}`;
  return `${SITE_URL}/${pathOrUrl.replace(/^\//, "")}`;
};

/**
 * Full URL of a page. Non-root pages end in "/" because GitHub Pages serves
 * folder/index.html files and redirects /projects to /projects/. The canonical
 * URL should be the address you actually end up on.
 */
export const pageUrl = (path) =>
  absoluteUrl(path === "/" ? "/" : `${path.replace(/\/$/, "")}/`);

/**
 * @typedef {Object} PageMetaInput
 * @property {string}  [title]        "Projects" → "Projects - Yvone Cortes". Omit for just the site name.
 * @property {string}  [description]  ~150 characters: shown under the link in Google and previews.
 * @property {string}  [path]         Route, e.g. "/projects". Used for canonical and og:url.
 * @property {string}  [image]        Path in public/ ("previews/home.png") or a full URL.
 * @property {boolean} [noindex]      Keep the page out of search results.
 */

/**
 * The <head> tags for a page, as plain data: [tagName, attributes, text?].
 * Shared by <PageMeta> (renders them with React in the browser) and
 * scripts/prerender.js (writes them into each page's HTML at build time),
 * so both always produce exactly the same tags.
 *
 * @param {PageMetaInput} meta
 */
export const headTags = ({
  title,
  description,
  path = "/",
  image = DEFAULT_PREVIEW_IMAGE,
  noindex = false,
}) => {
  const fullTitle = title ? `${title} - ${SITE_NAME}` : SITE_NAME;
  const url = pageUrl(path);
  return [
    ["title", {}, fullTitle],
    description && ["meta", { name: "description", content: description }],
    // canonical: the one "real" URL, so /projects?genre=… isn't seen as a duplicate
    ["link", { rel: "canonical", href: url }],
    noindex && ["meta", { name: "robots", content: "noindex" }],
    ["meta", { property: "og:site_name", content: SITE_NAME }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:title", content: fullTitle }],
    description && ["meta", { property: "og:description", content: description }],
    ["meta", { property: "og:url", content: url }],
    ["meta", { property: "og:image", content: absoluteUrl(image) }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
  ].filter(Boolean);
};
