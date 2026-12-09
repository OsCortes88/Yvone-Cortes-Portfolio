import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Scissors, Target, TrendingUp } from "lucide-react";
import Footer from "../components/Footer";
import MetaStrip from "../components/project-detail/MetaStrip";
import Section from "../components/project-detail/Section";
import Paragraphs from "../components/project-detail/Paragraphs";
import SkillsCard from "../components/project-detail/SkillsCard";
import AwardsCard from "../components/project-detail/AwardsCard";
import ProjectPager from "../components/project-detail/ProjectPager";
import { genres, projects } from "../data/projects";
import {
  focusRing,
  pillFillFromRight,
  getAdjacentProjects,
  getProjectBySlug,
} from "../utils/projectHelpers";

// Static data, so build the lookup once at module level.
const genreLabels = Object.fromEntries(genres.map((g) => [g.id, g.label]));

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(projects, slug);

  // Previous/Next keeps this same component mounted, so the browser would stay
  // scrolled at the bottom. Jump to the top whenever the slug changes.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-300 px-5 py-20 md:px-10">
        <title>Project not found - Yvone Cortes</title>
        <h1 className="shadow-into-light text-[44px] md:text-[64px]">Project not found</h1>
        <p className="mt-2 font-sans text-ink-muted">That project doesn't exist or was moved.</p>
        <Link to="/projects" className={`mt-6 inline-block font-sans font-semibold text-brand ${focusRing}`}>
          ← Back to all projects
        </Link>
      </main>
    );
  }

  const {
    title, youtubeId, objective, results,
    myMark = [], markImages = [], skills = [], awards = [], nominations = 0,
  } = project;
  const summary = project.summary ?? project.blurb;
  const genreLabel = genreLabels[project.genre];
  const { prev, next } = getAdjacentProjects(projects, slug);
  const hasMyMark = myMark.length > 0 || markImages.length > 0;
  const hasSidebar = skills.length > 0 || awards.length > 0 || nominations > 0;

  return (
    <>
      {/* React 19 hoists these into <head> while this page is mounted */}
      <title>{`${title} - Yvone Cortes`}</title>
      {summary && <meta name="description" content={summary} />}
      <meta property="og:title" content={`${title} - Yvone Cortes`} />
      {summary && <meta property="og:description" content={summary} />}

      {/* key={slug}: a fresh subtree per project, so open modals and expanded
          lists don't carry over when you click Previous/Next. */}
      <main key={slug} className="bg-paper text-ink">
        <div className="mx-auto max-w-300 px-5 pt-8 pb-10 md:px-10 md:pt-14 md:pb-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 font-sans text-sm text-ink-muted">
            <Link to="/projects" className={`group rounded-full outline-none ${focusRing}`}>
              <span className={pillFillFromRight}>← All projects</span>
            </Link>
            {genreLabel && (
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-peach-ink md:text-[13px]">
                {genreLabel}
              </span>
            )}
          </nav>

          <h1 className="shadow-into-light mt-6 mb-3 text-[44px] leading-[1.05] md:mt-8 md:mb-4 md:text-[80px]">
            {title}
          </h1>
          {summary && (
            <p className="max-w-180 font-sans text-base leading-relaxed text-ink-muted md:text-lg">
              {summary}
            </p>
          )}

          {youtubeId && (
            <div className="mt-8 aspect-video overflow-hidden rounded-xl border border-line bg-line md:mt-10 md:rounded-2xl">
              {/* youtube-nocookie: no YouTube cookies until the visitor presses play */}
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
                title={`${title} (video)`}
                className="block size-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}

          <MetaStrip project={project} genreLabel={genreLabel} />

          <div
            className={`mt-12 grid gap-10 md:mt-18 lg:gap-12 ${
              hasSidebar ? "lg:grid-cols-[minmax(0,1fr)_280px]" : ""
            }`}
          >
            <div className="flex min-w-0 flex-col gap-12 md:gap-14">
              {objective && (
                <Section id="objective" icon={Target} title="Objective">
                  <Paragraphs text={objective} />
                </Section>
              )}

              {hasMyMark && (
                <Section id="my-mark" icon={Scissors} title="My Mark">
                  <div className="flex flex-col gap-7">
                    {myMark.map((part, i) => (
                      <div key={part.heading ?? i} className="flex flex-col gap-3">
                        {part.heading && (
                          <h3 className="font-sans text-lg font-bold text-ink md:text-xl">
                            {part.heading}
                          </h3>
                        )}
                        <Paragraphs text={part.body} />
                      </div>
                    ))}
                  </div>

                  {markImages.length > 0 && (
                    // Phones: sideways scroll that bleeds to the screen edge. md+: 3-column grid.
                    <ul className="-mx-5 mt-7 flex snap-x gap-2.5 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:px-0">
                      {markImages.map((image) => (
                        <li key={image.src} className="w-65 shrink-0 snap-start md:w-auto">
                          <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            className="aspect-3/2 w-full rounded-[10px] bg-line object-cover"
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </Section>
              )}

              {results && (
                <Section id="results" icon={TrendingUp} title="Results">
                  <Paragraphs text={results} />
                </Section>
              )}
            </div>

            {hasSidebar && (
              <aside className="flex flex-col gap-6" aria-label="Project highlights">
                <SkillsCard skills={skills} />
                <AwardsCard awards={awards} nominations={nominations} projectTitle={title} />
              </aside>
            )}
          </div>

          <ProjectPager prev={prev} next={next} />
        </div>
      </main>

      <Footer />
    </>
  );
}
