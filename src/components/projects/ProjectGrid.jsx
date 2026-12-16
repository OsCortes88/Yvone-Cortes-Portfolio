import ProjectCard from "./ProjectCard";
import Reveal from "../Reveal";
/**
 * Responsive grid of ProjectCards: 1 column on phones, 2 on tablets, 3 on desktop.
 *
 * @param {import("../../data/projects").Project[]} props.projects
 * @param {3|4} [props.headingLevel]  Card title level (3 when the grid sits under an h2).
 * @param {boolean} [props.live]      Announce changes to screen readers (use when a filter changes the list).
 */
export default function ProjectGrid({
  projects,
  headingLevel = 3,
  live = false,
}) {
  return (
    <ul
      aria-live={live ? "polite" : undefined}
      className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
    >
      {projects.map((project, i) => (
        <Reveal as="li" key={project.slug} delay={(i % 3) * 150}>
          <ProjectCard project={project} headingLevel={headingLevel} />
        </Reveal>
      ))}
    </ul>
  );
}
