import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Scissors, Target, TrendingUp } from "lucide-react";
import Footer from "../components/Footer";
import MetaStrip from "../components/project-detail/MetaStrip";
import Section from "../components/project-detail/Section";
import Paragraphs from "../components/project-detail/Paragraphs";
import SkillsCard from "../components/project-detail/SkillsCard";
import AwardsCard from "../components/project-detail/AwardsCard";
import ProjectPager from "../components/project-detail/ProjectPager";
import VideoPlayer from "../components/VideoPlayer";
import PageMeta from "../components/PageMeta";
import { projectPageMeta } from "../data/pageMeta";
import { genres, projects } from "../data/projects";
import {
  focusRing,
  getAdjacentProjects,
  getProjectBySlug,
  projectPath,
} from "../utils/projectHelpers";

// Static data, so build the lookup once at module level.
const genreLabels = Object.fromEntries(genres.map((g) => [g.id, g.label]));

// Two layers on purpose: crumbText is the lettering every crumb shares;
// crumbClass adds the tag shape, for links only. The current page must stay a
// plain `block` so `truncate` can add "…": text-overflow only works on a block
// box, and an inline-flex tag grows to fit its text instead of shrinking.
const crumbText =
  "font-mono text-xs font-semibold uppercase tracking-wider md:text-[13px]";
const crumbClass = `${crumbText} inline-flex min-h-9 items-center rounded-lg px-2.5`;
// Links are tags styled like the genre dropdown icons: lavender with indigo
// text (4.83:1), filling indigo on hover (5.95:1). Peach-ink text would only
// be 4.19:1 on lavender, so it's kept for the current page, which sits on the
// page background and has no tag shape (= not clickable).
const crumbLinkClass = `${crumbClass} bg-brand text-paper transition-colors hover:bg-line hover:text-brand motion-reduce:transition-none md:px-3 ${focusRing}`;

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(projects, slug);
  const headingRef = useRef(null);

  // On every project change (including Previous/Next, which keeps this
  // component mounted): jump to the top, and move focus to the new <h1>.
  // The link that was clicked is gone after the remount, so without this,
  // focus falls back to <body> and screen readers announce nothing.
  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-300 px-5 py-20 md:px-10">
        {/* noindex: a "not found" page shouldn't show up in search results */}
        <PageMeta title="Project not found" path={projectPath(slug)} noindex />
        <h1 className="shadow-into-light text-[44px] md:text-[64px]">
          Project not found
        </h1>
        <p className="mt-2 font-sans text-ink-muted">
          That project doesn't exist or was moved.
        </p>
        <Link
          to="/projects"
          className={`mt-6 inline-block font-sans font-semibold text-brand ${focusRing}`}
        >
          ← Back to all projects
        </Link>
      </main>
    );
  }

  const {
    title,
    youtubeId,
    objective,
    results,
    myMark = [],
    markImages = [],
    skills = [],
    awards = [],
    nominations = 0,
  } = project;
  const summary = project.summary ?? project.blurb;
  const genreLabel = genreLabels[project.genre];
  const { prev, next } = getAdjacentProjects(projects, slug);
  const hasMyMark = myMark.length > 0 || markImages.length > 0;
  const hasSidebar = skills.length > 0 || awards.length > 0 || nominations > 0;

  return (
    <>
      <PageMeta {...projectPageMeta(project)} />

      {/* key={slug}: a fresh subtree per project, so open modals and expanded
          lists don't carry over when you click Previous/Next. */}
      <main key={slug} className="bg-paper text-ink">
        <section
          aria-labelledby="project-title"
          className="bg-cover bg-center text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(50,52,128,.55), rgba(50,52,128,.55)), url(${import.meta.env.BASE_URL}banner.webp)`,
          }}
        >
          <div className="mx-auto max-w-300 px-5 py-12 md:px-10 md:pt-24 md:pb-22">
            {/* Breadcrumb (WAI-ARIA pattern): an ordered list, separators hidden from
              screen readers, current page marked with aria-current. The genre
              links back to the Projects page with that dropdown open. */}
            <nav aria-label="Breadcrumb">
              <ol className="flex min-w-0 items-center gap-1.5 md:gap-2">
                <li className="shrink-0">
                  <Link to="/projects" className={crumbLinkClass}>
                    Projects
                  </Link>
                </li>
                {genreLabel && (
                  <>
                    <li aria-hidden="true" className="shrink-0">
                      <ChevronRight size={14} />
                    </li>
                    <li className="shrink-0">
                      <Link
                        to={`/projects?genre=${project.genre}`}
                        className={crumbLinkClass}
                      >
                        {genreLabel}
                      </Link>
                    </li>
                  </>
                )}
                <li aria-hidden="true" className="shrink-0">
                  <ChevronRight size={14} />
                </li>
                {/* min-w-0 + truncate: a long title shrinks to "…" instead of wrapping */}
                <li className="min-w-0">
                  <span
                    aria-current="page"
                    className={`${crumbText} block truncate text-line`}
                  >
                    {title}
                  </span>
                </li>
              </ol>
            </nav>

            <h1
              id="project-title"
              ref={headingRef}
              tabIndex={-1}
              className="shadow-into-light mt-4 mb-3 focus:outline-none text-[44px] leading-[1.05] md:mt-6 md:mb-4 md:text-[80px]"
            >
              {title}
            </h1>
            {summary && (
              <p className="max-w-180 font-sans text-base leading-relaxed text-white/90 md:text-lg">
                {summary}
              </p>
            )}
          </div>
        </section>
        <div className="mx-auto max-w-300 px-5 pt-8 pb-10 md:px-10 md:pt-14 md:pb-16">
          {youtubeId && (
            <div className="mt-8 aspect-video overflow-hidden rounded-xl border border-line bg-line md:mt-10 md:rounded-2xl">
              <VideoPlayer
                youtubeId={youtubeId}
                title={title}
                thumbnail={project.thumbnail}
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
                      <div
                        key={part.heading ?? i}
                        className="flex flex-col gap-3"
                      >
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
                        <li
                          key={image.src}
                          className="w-65 shrink-0 snap-start md:w-auto"
                        >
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
              <aside
                className="flex flex-col gap-6"
                aria-label="Project highlights"
              >
                <SkillsCard skills={skills} />
                <AwardsCard
                  awards={awards}
                  nominations={nominations}
                  projectTitle={title}
                />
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
