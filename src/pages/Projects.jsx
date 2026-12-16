import Footer from "../components/Footer";
import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";
import FeaturedProjects from "../components/projects/FeaturedProjects";
import GenreAccordion from "../components/projects/GenreAccordion";
import { genres, projects } from "../data/projects";
import { getFeaturedProjects, groupByGenre } from "../utils/projectHelpers";
import Reveal from "../components/Reveal";

// Data is static, so derive once at module level instead of every render.
const featuredProjects = getFeaturedProjects(projects);
const projectsByGenre = groupByGenre(projects);
const genreLabels = Object.fromEntries(genres.map((g) => [g.id, g.label]));

export default function Projects() {
  return (
    <>
      <PageMeta {...pageMeta.projects} />

      <main className="bg-paper text-ink">
        <section
          aria-labelledby="projects-heading"
          className="bg-cover bg-center text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(50,52,128,.55), rgba(50,52,128,.55)), url(${import.meta.env.BASE_URL}banner.webp)`,
          }}
        >
          <div className="mx-auto max-w-300 px-5 py-12 md:px-10 md:pt-24 md:pb-22">
            <h1
              id="projects-heading"
              className="shadow-into-light my-3 text-[52px] leading-[1.05] md:my-4 md:text-[80px]"
            >
              Projects
            </h1>
            <p className="max-w-155 font-sans text-[15px] leading-relaxed text-white/90 md:text-lg">
              Video editor focused on film and entertainment: short films, music
              videos and interviews, cut in Premiere Pro and colored in DaVinci
              Resolve.
            </p>
          </div>
        </section>

        <FeaturedProjects
          projects={featuredProjects}
          genreLabels={genreLabels}
        />

        <section
          id="genres"
          aria-labelledby="genres-heading"
          className="mx-auto max-w-300 scroll-mt-24 px-5 pb-10 md:px-10 md:pb-20"
        >
          <Reveal>
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id="genres-heading"
                className="font-sans text-xl font-bold md:text-2xl"
              >
                Browse by genre
              </h2>
              <p className="hidden font-sans text-sm text-ink-muted md:block">
                Select a genre to expand
              </p>
            </div>
          </Reveal>
          {genres.length > 0 ? (
            <GenreAccordion genres={genres} projectsByGenre={projectsByGenre} />
          ) : (
            <p className="py-6 font-sans text-ink-muted">
              Projects coming soon.
            </p>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
