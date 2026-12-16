import { useState } from "react";
import { Link } from "react-router-dom";
import GenreFilter from "./projects/GenreFilter";
import ProjectGrid from "./projects/ProjectGrid";
import { genres, projects } from "../data/projects";
import {
  focusRing,
  getFeaturedProjects,
  getRecentProjects,
  pillFillFromLeft,
} from "../utils/projectHelpers";
import Reveal from "./Reveal";

const LIMIT = 3;
const ALL = "all";

// Static data: work these out once, not on every render.
const featured = getFeaturedProjects(projects).slice(0, LIMIT);
// Only offer genres that have projects, so no filter ever shows an empty grid.
const genresWithWork = genres.filter((g) =>
  projects.some((p) => p.genre === g.id),
);
const filters = [{ id: ALL, label: "All" }, ...genresWithWork];

/**
 * "All" = the featured projects (same ranking as the Projects page).
 * A genre = its 3 most recent projects.
 */
export default function FeatureddWork() {
  const [active, setActive] = useState(ALL);

  const shown =
    active === ALL
      ? featured
      : getRecentProjects(projects, { genre: active, limit: LIMIT });
  const activeLabel = filters.find((f) => f.id === active)?.label;

  // With a genre picked, open the Projects page with that genre's dropdown open
  // (GenreAccordion reads ?genre=).
  const seeAllPath = active === ALL ? "/projects" : `/projects?genre=${active}`;

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="mx-auto w-full max-w-300 px-5 py-14 md:px-10 md:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <Reveal>
            <h2 id="selected-work-heading" className="text-5xl md:text-6xl">
              Featured Work
            </h2>
          </Reveal>
          <Reveal>
            <p className="mt-2 font-sans text-ink-muted">
              {active === ALL
                ? "A few projects that show my range."
                : `My latest ${activeLabel.toLowerCase()}.`}
            </p>
          </Reveal>
        </div>

        <GenreFilter options={filters} value={active} onChange={setActive} />
      </div>

      {/* live: screen readers hear the new results when a filter changes */}
      <ProjectGrid projects={shown} headingLevel={3} live />

      <div className="mt-10 flex justify-center">
        <Reveal>
          <Link to={seeAllPath} className={`group rounded-full ${focusRing}`}>
            <span className={`${pillFillFromLeft} px-6 text-base`}>
              {active === ALL ? "See all projects" : `See all ${activeLabel}`}
              <span aria-hidden="true">&nbsp;→</span>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
