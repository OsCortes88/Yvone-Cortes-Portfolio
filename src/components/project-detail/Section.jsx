import Reveal from "../Reveal";

/** Content section with an icon tile next to its heading (Objective, My Mark, Results). */
export default function Section({ id, icon: Icon, title, children }) {
  return (
    <section aria-labelledby={id}>
      <Reveal>
        <h2
          id={id}
          className="mb-4 flex items-center gap-3 font-sans text-[26px] font-bold leading-tight text-ink md:text-[32px]"
        >
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-line text-brand md:size-11"
          >
            <Icon size={22} strokeWidth={2} />
          </span>
          {title}
        </h2>
      </Reveal>
      <Reveal>{children}</Reveal>
    </section>
  );
}
