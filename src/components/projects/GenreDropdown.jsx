import { Film, Minus, Plus } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { focusRing, projectCount } from "../../utils/projectHelpers";
import Reveal from "../Reveal";

/**
 * One accordion row (WAI-ARIA accordion pattern):
 * heading > button[aria-expanded][aria-controls] + region panel.
 * Closed panels are `inert`, so their links can't be tabbed into
 * and screen readers skip them.
 */
export default function GenreDropdown({ genre, projects, isOpen, onToggle }) {
  const buttonId = `genre-${genre.id}-button`;
  const panelId = `genre-${genre.id}-panel`;
  const GenreIcon = genre.icon ?? Film;
  const ToggleIcon = isOpen ? Minus : Plus;

  return (
    <div className="border-t border-line">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className={`flex min-h-14 w-full scroll-mt-24 cursor-pointer items-center gap-3 rounded-md py-4 text-left text-ink md:gap-5 md:py-5 ${focusRing}`}
        >
          <span
            aria-hidden="true"
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors md:h-11 md:w-11 ${
              isOpen ? "bg-brand text-paper" : "bg-line text-brand"
            }`}
          >
            <GenreIcon
              className="h-4.5 w-4.5 md:h-5.5 md:w-5.5"
              strokeWidth={1.75}
            />
          </span>
          <span className="flex-1 font-sans text-[19px] font-medium md:text-[26px]">
            {genre.label}
          </span>
          <span className="font-sans text-xs text-ink-muted md:text-[13px]">
            {projectCount(projects.length)}
          </span>
          <ToggleIcon
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-brand md:h-6 md:w-6"
          />
        </button>
      </h3>

      {/* grid-rows 0fr -> 1fr animates height without measuring it */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          {projects.length === 0 ? (
            <p className="pb-6 font-sans text-sm text-ink-muted md:pb-8 md:pl-16">
              Projects coming soon.
            </p>
          ) : (
            // Phone: vertical list, capped height, scrolls down.
            // md+: one row that scrolls sideways (snaps card by card).
            // p-1 keeps focus outlines from being clipped by the overflow.
            <div className="max-h-104 overflow-y-auto md:overscroll-x-contain p-1 pb-6 md:max-h-none md:snap-x md:snap-mandatory md:scroll-pl-16 md:overflow-x-auto md:overflow-y-hidden md:pb-8 md:pl-16">
              <ul className="grid gap-3 md:flex md:gap-5">
                {projects.map((project, i) => (
                  <Reveal
                    as="li"
                    delay={(i % projects.length) * 150}
                    key={project.slug}
                    className="md:w-72 md:shrink-0 md:snap-start"
                  >
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
