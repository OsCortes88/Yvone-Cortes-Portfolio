import { thumbnailSrc } from "../../utils/projectHelpers";

const playSizes = {
  lg: "h-14 w-14 md:h-18 md:w-18",
  md: "h-10 w-10 md:h-12 md:w-12",
  sm: "h-6 w-6 md:h-10 md:w-10",
};

/**
 * 16:9 thumbnail with a play icon. Decorative: the card's title already
 * describes it, so the image gets alt="" and the icon is aria-hidden.
 */
export default function ProjectThumbnail({
  project,
  size = "md",
  priority = false,
  className = "rounded-xl border border-line",
}) {
  const src = thumbnailSrc(project);
  const isLead = size === "lg";

  return (
    <div className={`relative aspect-video overflow-hidden bg-line ${className}`}>
      {src && (
        <img
          src={src}
          alt=""
          width={480}
          height={360}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      )}

      <span className="absolute inset-0 grid place-items-center">
        <svg
          viewBox="0 0 72 72"
          aria-hidden="true"
          className={`${playSizes[size]} drop-shadow-sm`}
        >
          <circle
            cx="36"
            cy="36"
            r="34"
            className={isLead ? "fill-brand" : "fill-paper/90 stroke-ink"}
            strokeWidth="2"
          />
          <path
            d="M29 24 L50 36 L29 48 Z"
            className={isLead ? "fill-paper" : "fill-ink"}
          />
        </svg>
      </span>

      {project.badge && (
        <span className="absolute left-3 top-3 md:left-4 md:top-4 rounded-full bg-peach px-2.5 py-1 text-[11px] md:text-xs font-semibold text-ink">
          {project.badge}
        </span>
      )}
    </div>
  );
}
