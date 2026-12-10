import { Link } from "react-router-dom";
import {
  focusRing,
  pillFillFromLeft,
  pillFillFromRight,
  projectPath,
} from "../../utils/projectHelpers";

// Pill buttons at every size. md+: the project title sits under the pill and
// truncates with an ellipsis. On phones the title is sr-only, so screen
// readers still hear where the link goes.
const linkClass = `group flex min-w-0 max-w-[45%] flex-col gap-2.5 rounded-3xl text-ink outline-none ${focusRing}`;
const titleClass = "shadow-into-light max-md:sr-only truncate font-sans text-2xl text-ink group-hover:text-brand";

export default function ProjectPager({ prev, next }) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="More projects"
      className="mt-16 flex justify-between gap-4 border-t border-line pt-6 md:mt-22 md:gap-12 md:pt-8"
    >
      {prev ? (
        <Link to={projectPath(prev.slug)} className={linkClass}>
          <span className={`${pillFillFromRight} self-start`}>← Previous</span>
          <span className={titleClass}>{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to={projectPath(next.slug)} className={`${linkClass} items-end text-right`}>
          <span className={`${pillFillFromLeft} self-end`}>Next →</span>
          <span className={`${titleClass} max-w-full`}>{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
