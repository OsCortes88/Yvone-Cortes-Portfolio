// Head-tag info for each page that isn't a project.
// Lives in a plain data file (no JSX) so both the pages and the build-time
// prerender script (scripts/prerender.js, runs in Node) can read it.
// Project pages build theirs from projects.js via projectPageMeta().
//
// To give a page its own link-preview image, put a 1200x630 JPG in
// public/previews/ and add it here, e.g.  image: "previews/home.png"

/** @type {Record<string, import("./site.js").PageMetaInput>} */
export const pageMeta = {
  home: {
    path: "/",
    // TODO: replace with Yvone's own description (~150 characters)
    description:
      "Yvone Cortes is a video editor, mentor and content creator focused on film and entertainment.",
    image: "previews/home.png",
  },
  projects: {
    title: "Projects",
    path: "/projects",
    description:
      "Selected work from Yvone Cortes, a video editor focused on film and entertainment: short films, music videos, interviews and more.",
  },
  about: {
    title: "About",
    path: "/about",
    // TODO: replace with the real description once this page has content
    description: "Sample description for the About page of Yvone Cortes's portfolio.",
  },
  resume: {
    title: "Resume",
    path: "/resume",
    description:
      "Resume of Yvone Cortes, video editor, mentor and content creator. View it online or download the PDF.",
  },
  contact: {
    title: "Contact",
    path: "/contact",
    // TODO: update once the contact form is in
    description:
      "Get in touch with Yvone Cortes about video editing roles, freelance projects and collaborations.",
  },
  filmography: {
    title: "Filmography",
    path: "/filmography",
    // TODO: replace with the real description once this page has content
    description: "Sample description for the Filmography page of Yvone Cortes's portfolio.",
  },
};

/**
 * Head-tag info for a project page. Shared by ProjectDetail and the prerender
 * script. Preview image: custom thumbnail, else YouTube's (hqdefault exists
 * for every video), else the site default.
 */
export const projectPageMeta = (project) => ({
  title: project.title,
  description: project.summary ?? project.blurb,
  path: `/projects/${project.slug}`,
  image:
    project.thumbnail ??
    (project.youtubeId
      ? `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`
      : undefined),
});
