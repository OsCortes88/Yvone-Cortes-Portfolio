import Reveal from "../Reveal";
import ExpandableList from "./ExpandableList";
import TeamPreview from "./TeamPreview";

const labelClass = "font-mono text-xs font-semibold uppercase tracking-wider text-peach-ink md:text-[13px]";
const valueClass = "font-sans text-[15px] font-semibold text-ink md:text-base";

/**
 * Role · Genre · Year · Runtime · Tools · Team. Missing fields are skipped.
 * Phone/tablet: 2 columns, Tools and Team full width. lg+: one flex row where
 * Team gets ~1.6x the width so collaborator names don't get cut off.
 * Borders come from gap-px over a line-colored background, so they stay right
 * however many cells there are.
 */
export default function MetaStrip({ project, genreLabel }) {
  const { title, role = [], year, runtime, tools = [], credits = [] } = project;

  const small = [
    role.length > 0 && {
      label: "Role",
      content: <ExpandableList items={role} initial={1} label="roles" />,
    },
    genreLabel && { label: "Genre", content: <span className={valueClass}>{genreLabel}</span> },
    year && { label: "Year", content: <span className={valueClass}>{year}</span> },
    runtime && { label: "Runtime", content: <span className={valueClass}>{runtime}</span> },
  ].filter(Boolean);

  // With an odd number of small cells, the last one fills its row on phones
  // so there's no empty gap.
  const cells = small.map((cell, i) => ({
    ...cell,
    wide: small.length % 2 === 1 && i === small.length - 1,
  }));
  if (tools.length > 0) {
    cells.push({
      label: "Tools",
      wide: true,
      content: <ExpandableList items={tools} initial={2} label="tools" />,
    });
  }
  if (credits.length > 0) {
    cells.push({
      label: "Team",
      wide: true,
      grow: true,
      content: <TeamPreview credits={credits} projectTitle={title} />,
    });
  }

  if (cells.length === 0) return null;

  return (
    <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:mt-6 lg:flex">
      {cells.map(({ label, content, wide, grow }, i) => (
        <Reveal
          delay={(i % cells.length) * 50}
          key={label}
          className={`flex min-w-0 flex-col gap-1.5 bg-white p-4 md:p-5 lg:basis-0 ${wide ? "col-span-2" : ""} ${grow ? "lg:grow-[1.6]" : "lg:grow"}`}
        >
          <dt className={labelClass}>{label}</dt>
          <dd className="flex min-w-0 flex-col gap-1.5">{content}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
