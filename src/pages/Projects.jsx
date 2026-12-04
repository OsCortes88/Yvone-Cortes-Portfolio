import Footer from "../components/Footer";
import FeaturedProjects from "../components/projects/FeaturedProjects";
import GenreAccordion from "../components/projects/GenreAccordion";
import { genres, projects } from "../data/projects";
import { groupByGenre } from "../utils/projectHelpers";

// Data is static, so derive once at module level instead of every render.
const featuredProjects = projects.filter((p) => p.featured);
const projectsByGenre = groupByGenre(projects);
const genreLabels = Object.fromEntries(genres.map((g) => [g.id, g.label]));

const description =
  "Selected work from Yvone Cortes, a video editor focused on film and entertainment: short films, music videos, interviews and more.";

export default function Projects() {
  return (
    <>
      {/* React 19 hoists these into <head> while this page is mounted */}
      <meta name="description" content={description} />
      <meta property="og:title" content="Projects - Yvone Cortes" />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />

      <main className="bg-paper text-ink">
        <section
          aria-labelledby="projects-heading"
          className="bg-cover bg-center text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(50,52,128,.55), rgba(50,52,128,.55)), url(${import.meta.env.BASE_URL}banner.png)`,
          }}
        >
          <div className="mx-auto max-w-300 px-5 py-12 md:px-10 md:pt-24 md:pb-22">
            <p aria-hidden="true" className="font-mono text-xs tracking-[0.08em] text-[#FFE3D6] md:text-[13px]">
              00:00:00:01 — PROJECTS
            </p>
            <h1
              id="projects-heading"
              className="shadow-into-light my-3 text-[52px] leading-[1.05] md:my-4 md:text-[80px]"
            >
              Selected work
            </h1>
            <p className="max-w-155 font-sans text-[15px] leading-relaxed text-white/90 md:text-lg">
              Video editor focused on film and entertainment: short films, music
              videos and interviews, cut in Premiere Pro and colored in DaVinci
              Resolve.
            </p>
          </div>
        </section>

        <FeaturedProjects projects={featuredProjects} genreLabels={genreLabels} />

        <section
          aria-labelledby="genres-heading"
          className="mx-auto max-w-300 px-5 pb-10 md:px-10 md:pb-20"
        >
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="genres-heading" className="font-sans text-xl font-bold md:text-2xl">
              Browse by genre
            </h2>
            <p className="hidden font-sans text-sm text-ink-muted md:block">
              Select a genre to expand
            </p>
          </div>

          {genres.length > 0 ? (
            <GenreAccordion genres={genres} projectsByGenre={projectsByGenre} />
          ) : (
            <p className="py-6 font-sans text-ink-muted">Projects coming soon.</p>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
