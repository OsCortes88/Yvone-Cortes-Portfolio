import ColaboratorRow from "./ColaboratorRow";

/** Credits modal body: one block per role, as many columns as fit (1 on phones). */
export default function CreditsList({ credits }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-x-6 gap-y-7">
      {credits.map((group) => (
        <section key={group.role} aria-labelledby={`credits-${group.role}`}>
          <h3
            id={`credits-${group.role}`}
            className="mb-3 font-mono text-xs uppercase tracking-wider text-peach-ink"
          >
            {group.role}
          </h3>
          <ul className="flex flex-col gap-3">
            {group.colaborators.map((credit, i) => (
              <li key={`${credit.colaborator}-${i}`}>
                <ColaboratorRow
                  colaboratorId={credit.colaborator}
                  subtitle={credit.character && `as ${credit.character}`}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
