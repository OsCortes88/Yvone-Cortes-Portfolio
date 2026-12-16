import FeaturedProjectCard from "./FeaturedProjectCard";
import { projectCount } from "../../utils/projectHelpers";
import Reveal from "../Reveal";

/**
 * Desktop: big lead card + the rest stacked on the right.
 * Below lg: lead card, then the rest in a swipeable row.
 */
export default function FeaturedProjects({ projects, genreLabels }) {
  if (projects.length === 0) return null;

  const [lead, ...rest] = projects;

  return (
    <section
      aria-labelledby="featured-heading"
      className="mx-auto max-w-300 px-5 pt-8 pb-8 md:px-10 md:pt-14 md:pb-18"
    >
      <Reveal>
        <div className="mb-4 flex items-baseline justify-between md:mb-5">
          <h2
            id="featured-heading"
            className="font-sans text-xl font-bold md:text-2xl"
          >
            Featured
          </h2>
          <p className="hidden font-mono text-[13px] text-ink-muted md:block">
            {projectCount(projects.length)}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[2fr_1fr] lg:gap-6">
        <Reveal>
          <FeaturedProjectCard
            project={lead}
            genreLabel={genreLabels[lead.genre]}
            variant="lead"
          />
        </Reveal>

        {rest.length > 0 && (
          <div className="min-w-0">
            <ul
              aria-label="More featured projects"
              className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pt-1 pb-2 md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:flex-col lg:gap-6 lg:overflow-visible lg:p-0"
            >
              {rest.map((project, i) => (
                <Reveal
                  as="li"
                  delay={(i % rest.length) * 100}
                  key={project.slug}
                  className="w-65 shrink-0 snap-start sm:w-75 lg:w-auto"
                >
                  <FeaturedProjectCard
                    project={project}
                    genreLabel={genreLabels[project.genre]}
                  />
                </Reveal>
              ))}
            </ul>
            {rest.length > 1 && (
              <p
                aria-hidden="true"
                className="mt-2 font-sans text-xs text-ink-muted lg:hidden"
              >
                Swipe for more →
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
