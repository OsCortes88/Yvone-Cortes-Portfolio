import { Link } from "react-router-dom";
import { focusRing, projectPath } from "../../utils/projectHelpers";
import Years from "./Years";

/**
 * Filmography as ruled rows, like the About mock: year | title | role.
 *
 * Phone: two columns. The role drops under the title so long titles and
 *        descriptions get the width instead of being squeezed into a third column.
 * sm+:   three columns, like the mock (90px | 2fr | 1fr).
 *
 * items:            see src/data/filmography.js
 * showDescriptions: adds each entry's description under its title.
 */
export default function FilmographyList({ items, showDescriptions = false }) {
  return (
    <ol className="border-t border-line">
      {items.map((entry) => (
        <li
          key={`${entry.title}-${entry.start}`}
          // sm:items-baseline lines the year, title and role up on their
          // first line of text, even when a description makes the row taller.
          className="grid grid-cols-[4.75rem_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-line py-4.5 sm:grid-cols-[90px_minmax(0,2fr)_minmax(0,1fr)] sm:items-baseline"
        >
          <p className="font-mono text-sm text-ink-muted">
            <Years start={entry.start} end={entry.end} />
          </p>

          <div className="min-w-0">
            <h3 className="font-sans text-base font-semibold text-ink">
              {entry.slug ? (
                <Link
                  to={projectPath(entry.slug)}
                  className={`rounded-sm text-brand underline-offset-4 hover:underline ${focusRing}`}
                >
                  {entry.title}
                </Link>
              ) : (
                entry.title
              )}
            </h3>
            {showDescriptions && (
              <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-muted">
                {entry.description}
              </p>
            )}
          </div>

          {/* col-start-2: under the title on phones; its own column from sm */}
          <p className="col-start-2 text-ink-muted sm:col-start-auto">
            {entry.role}
          </p>
        </li>
      ))}
    </ol>
  );
}
