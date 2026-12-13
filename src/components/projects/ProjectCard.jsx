import { Link } from "react-router-dom";
import ProjectThumbnail from "./ProjectThumbnail";
import { projectMeta, projectPath } from "../../utils/projectHelpers";

/**
 * Card inside a genre dropdown.
 * Phone: thumbnail left, text right. md+: thumbnail on top.
 * "Learn more" is stretched over the card so the whole card is clickable.
 * headingLevel: 4 inside a genre dropdown (under its h3), 3 under a page h2.
 */
export default function ProjectCard({ project, headingLevel = 4 }) {
  const meta = projectMeta(project);
  const Heading = `h${headingLevel}`;

  return (
    <article className="group relative flex h-full gap-3 rounded-xl border border-line bg-white p-2.5 transition-shadow hover:shadow-md has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand md:flex-col md:gap-0 md:overflow-hidden md:p-0">
      <div className="w-28 shrink-0 md:w-full">
        <ProjectThumbnail
          project={project}
          size="sm"
          className="rounded-md md:rounded-none md:border-b md:border-line"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-2 md:p-4">
        {meta && (
          <p className="font-mono text-[11px] text-ink-muted md:text-xs">{meta}</p>
        )}
        <Heading className="font-sans text-sm font-semibold leading-snug text-ink md:text-lg">
          {project.title}
        </Heading>
        {project.blurb && (
          <p className="hidden flex-1 font-sans text-sm leading-normal text-ink-muted md:block">
            {project.blurb}
          </p>
        )}
        <Link
          to={projectPath(project.slug)}
          className="mt-auto self-start py-1.5 text-[13px] font-semibold text-brand outline-none after:absolute after:inset-0 after:content-[''] md:mt-2 md:rounded-full md:border md:border-brand md:px-4 md:py-2.5 md:text-sm bg-linear-to-r from-brand-hover to-brand-hover bg-size-[0%_100%] bg-left bg-no-repeat transition-[background-size,color] duration-300 ease-out group-hover:bg-size-[100%_100%] group-hover:text-paper"
>
          Learn more<span className="sr-only"> about {project.title}</span>
          <span aria-hidden="true"> →</span>
        </Link>
      </div>
    </article>
  );
}
