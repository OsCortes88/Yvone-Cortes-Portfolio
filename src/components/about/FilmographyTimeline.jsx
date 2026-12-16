import { Link } from "react-router-dom";
import { focusRing, projectPath } from "../../utils/projectHelpers";
import Reveal from "../Reveal";
import Years from "./Years";

/**
 * Filmography as a timeline, newest first.
 *
 * Below lg: vertical. A line down the left (the <ol>'s ::before, so the <ol>
 *           only holds <li>s), every entry to its right.
 * lg+:      horizontal. A grid of up to 4 per row that wraps to a new row
 *           when it runs out. Each entry draws its own piece of the line
 *           (border-top), and with no column gap those pieces join into one
 *           line per row, so a wrapped row gets its own line.
 *
 * items: see src/data/filmography.js
 */
export default function FilmographyTimeline({ items }) {
  return (
    <ol className="relative before:absolute before:inset-y-2 before:left-1.75 before:w-0.5 before:bg-periwinkle/40 lg:grid lg:grid-cols-4 lg:gap-y-14 lg:before:hidden">
      {items.map((entry, i) => (
        // Each entry fades in as it scrolls into view. On desktop the 4 in a
        // row stagger left to right (i % 4), and each new row starts at 0.
        <Reveal
          as="li"
          key={`${entry.title}-${entry.start}`}
          delay={(i % 4) * 100}
          className="relative pb-10 pl-10 last:pb-0 lg:border-t-2 lg:border-periwinkle/40 lg:pt-7 lg:pr-8 lg:pb-0 lg:pl-0"
        >
          {/* Dot on the line (decorative). lg: centered on the top border. */}
          <span
            aria-hidden="true"
            className="absolute top-1.5 left-0 h-4 w-4 rounded-full border-4 border-paper bg-brand lg:-top-px lg:-translate-y-1/2"
          />
          <h3 className="font-sans text-xl font-bold text-ink">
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
          <p className="mt-1 font-mono text-sm font-medium text-peach-ink">
            <Years start={entry.start} end={entry.end} />
          </p>
          <p className="mt-2 leading-relaxed text-ink-muted">
            {entry.description}
          </p>
        </Reveal>
      ))}
    </ol>
  );
}
