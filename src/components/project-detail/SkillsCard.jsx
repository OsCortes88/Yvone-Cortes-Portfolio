import Reveal from "../Reveal";

/** Sidebar card of skill chips. Hidden when there are none. */
export default function SkillsCard({ skills = [] }) {
  if (skills.length === 0) return null;

  return (
    <Reveal>
    <section aria-labelledby="skills-heading" className="rounded-xl border border-line bg-white p-5 md:p-6">
      <h2 id="skills-heading" className="font-mono text-xs font-semibold uppercase tracking-wider text-peach-ink md:text-[13px]">
        Skills used
      </h2>
      <ul className="mt-3.5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-full border border-line bg-paper px-3 py-1 font-sans text-[13px] text-ink">
            {skill}
          </li>
        ))}
      </ul>
    </section>
</Reveal>
  );
}
