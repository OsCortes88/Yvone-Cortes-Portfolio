import { Link } from "react-router-dom";
import ProjectThumbnail from "./ProjectThumbnail";
import { projectPath } from "../../utils/projectHelpers";

/**
 * Featured card. variant="lead" = the big one, "compact" = the side ones.
 * The title link is stretched over the whole card (after:inset-0), so the
 * card is one click target but screen readers only hear the title once.
 */
export default function FeaturedProjectCard({
  project,
  genreLabel,
  variant = "compact",
}) {
  const isLead = variant === "lead";
  const chips = [ project.role, ...(project.tags ?? [])].filter(
    Boolean,
  );

  return (
    <article
      className={`group relative flex flex-col rounded-xl text-ink has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-brand ${
        isLead ? "gap-3 md:gap-3.5" : "gap-2 md:gap-2.5"
      }`}
    >
      <ProjectThumbnail
        project={project}
        size={isLead ? "lg" : "md"}
        priority={isLead}
      />

      {
        genreLabel && (
          <span className="flex flex-row items-center gap-2">
            <p className="font-mono  text-[11px] md:text-xs uppercase text-brand">
              {genreLabel} -
            </p>
            
            <ul className="flex flex-wrap gap-2 text-xs text-ink-muted" aria-label="Project details">
              {chips.map((chip) => (
                <li key={chip} className="rounded-full border border-[#C9C6E2] px-2.5 py-1">
                  {chip}
                </li>
              ))}
            </ul>
          </span>
        )
      }

      <h3
        className={`font-sans font-bold leading-tight ${
          isLead ? "text-[22px] md:text-[28px]" : "text-base md:text-xl"
        }`}
      >
        <Link
          to={projectPath(project.slug)}
          className="text-ink outline-none after:absolute after:inset-0 after:content-['']"
        >
          {project.title}
        </Link>
      </h3>

      {project.blurb && (
        <p
          className={`font-sans leading-relaxed text-ink-muted ${
            isLead ? "text-[15px] md:text-base" : "hidden lg:block text-sm"
          }`}
        >
          {project.blurb}
        </p>
      )}

      <span aria-hidden="true" className={`font-semibold text-brand group-hover:text-brand-hover ${
          isLead ? "" : "hidden lg:block text-sm"
        }`}>
        View Project →
      </span>
    </article>
  );
}
