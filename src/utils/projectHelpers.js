// Small helpers shared by the project components.
// Kept out of the .jsx files so those only export components (fast refresh).

/** Route for a project's detail page (page itself comes later). */
export const projectPath = (slug) => `/projects/${slug}`;

/** "2024 · Editor" (first role only) — skips whatever is missing. */
export const projectMeta = ({ year, role = [] }) =>
  [year, role[0]].filter(Boolean).join(" · ");

/** Splits text on blank lines into paragraph strings (one per <p>). */
export const toParagraphs = (text = "") =>
  text
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);

export const getProjectBySlug = (projects, slug) =>
  projects.find((p) => p.slug === slug);

/** Previous/next project in list order (no wraparound). */
export const getAdjacentProjects = (projects, slug) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return { prev: projects[i - 1], next: projects[i + 1] };
};

/** Where a collaborator's name links: portfolio first, then LinkedIn, else null. */
export const colaboratorLink = ({ portfolio, linkedin }) =>
  portfolio ?? linkedin ?? null;

/** Every credit as one flat list, each tagged with its role. */
export const flattenCredits = (credits = []) =>
  credits.flatMap((group) =>
    group.colaborators.map((credit) => ({ ...credit, role: group.role })),
  );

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

/**
 * Newest first by `year` (projects without a year go last), optionally one
 * genre only. toSorted() returns a copy, so the original list keeps its order.
 */
export const getRecentProjects = (projects, { genre, limit = 3 } = {}) =>
  projects
    .filter((p) => !genre || p.genre === genre)
    .toSorted((a, b) => (b.year ?? 0) - (a.year ?? 0))
    .slice(0, limit);

// Pill with a hover fill, like the cards' "Learn more" button. Put it on a <span>
// inside a link that has the `group` class: group-hover can only react to a
// parent, never the element itself. Keyboard focus triggers the fill too.
const pillBase =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-brand px-4 font-sans text-sm font-semibold text-brand bg-linear-to-r from-brand-hover to-brand-hover bg-size-[0%_100%] bg-no-repeat transition-[background-size,color] duration-300 ease-out motion-reduce:transition-none group-hover:bg-size-[100%_100%] group-hover:text-paper group-focus-visible:bg-size-[100%_100%] group-focus-visible:text-paper";

/** Fill grows from the left edge (forward: "Next"). */
export const pillFillFromLeft = `${pillBase} bg-left`;

/** Fill grows from the right edge (backward: "Previous", "All projects"). */
export const pillFillFromRight = `${pillBase} bg-right`;

/** Shared focus style (matches the Navbar). */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
