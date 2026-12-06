// Small helpers shared by the project components.
// Kept out of the .jsx files so those only export components (fast refresh).

/** Route for a project's detail page (page itself comes later). */
export const projectPath = (slug) => `/projects/${slug}`;

/** "2024 · Editor" — skips whatever is missing. */
export const projectMeta = ({ year, role }) =>
  [year, role].filter(Boolean).join(" · ");

/** Custom thumbnail first, then the YouTube one, else null (placeholder). */
export const thumbnailSrc = ({ thumbnail, youtubeId }) =>
  thumbnail ??
  (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : null);

/** "1 project" / "3 projects" */
export const projectCount = (n) => `${n} ${n === 1 ? "project" : "projects"}`;

/** { [genreId]: Project[] } in the order the projects are listed. */
export const groupByGenre = (projects) =>
  projects.reduce((acc, project) => {
    (acc[project.genre] ??= []).push(project);
    return acc;
  }, {});

  /** Ranked first (1 = main spot), then any `featured: true` in list order. */
const featuredRank = ({ featured }) =>
  typeof featured === "number" ? featured : Infinity;

export const getFeaturedProjects = (projects) =>
  projects
    .filter((p) => p.featured)
    .sort((a, b) => featuredRank(a) - featuredRank(b) || 0);

/** Shared focus style (matches the Navbar). */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
