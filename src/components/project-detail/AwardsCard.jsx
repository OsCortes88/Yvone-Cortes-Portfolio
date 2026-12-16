import { useState } from "react";
import { Trophy } from "lucide-react";
import Modal from "./Modal";
import { focusRing } from "../../utils/projectHelpers";
import Reveal from "../Reveal";

const PREVIEW_COUNT = 3;
const labelClass = "font-mono text-xs font-semibold uppercase tracking-wider text-peach-ink md:text-[13px]";

function AwardList({ awards }) {
  return (
    <ul className="flex flex-col gap-4">
      {awards.map((award, i) => (
        <li key={`${award.name}-${i}`} className="flex gap-3">
          <Trophy size={20} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
          <div className="flex flex-col gap-0.5">
            <span className="font-sans text-[15px] font-semibold text-ink">{award.name}</span>
            {(award.event || award.year) && (
              <span className="font-sans text-[13px] text-ink-muted">
                {[award.event, award.year].filter(Boolean).join(" · ")}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Sidebar card. Hidden when there are no awards and no nominations. */
export default function AwardsCard({ awards = [], nominations = 0, projectTitle }) {
  const [open, setOpen] = useState(false);
  if (awards.length === 0 && nominations === 0) return null;

  return (
    <Reveal>
    <section aria-labelledby="awards-heading" className="rounded-xl border border-line bg-white p-5 md:p-6">
      <h2 id="awards-heading" className="sr-only">Awards and nominations</h2>

      <dl className={`flex flex-col gap-1.5 ${awards.length > 0 ? "border-b border-line pb-3.5" : ""}`}>
        {awards.length > 0 && (
          <div className="flex items-baseline justify-between gap-3">
            <dt className={labelClass}>Awards</dt>
            <dd className={labelClass}>{awards.length}</dd>
          </div>
        )}
        {nominations > 0 && (
          <div className="flex items-baseline justify-between gap-3">
            <dt className={labelClass}>Nominations</dt>
            <dd className={labelClass}>{nominations}</dd>
          </div>
        )}
      </dl>

      {awards.length > 0 && (
        <div className="mt-4">
          <AwardList awards={awards.slice(0, PREVIEW_COUNT)} />
        </div>
      )}

      {awards.length > PREVIEW_COUNT && (
        <>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`mt-5 min-h-11 w-full cursor-pointer rounded-lg border border-line bg-paper font-sans text-sm font-semibold text-brand hover:bg-line ${focusRing}`}
          >
            View all {awards.length} awards
          </button>
          <Modal
            open={open}
            onClose={() => setOpen(false)}
            title="Awards"
            subtitle={[
              projectTitle,
              `${awards.length} awards`,
              nominations > 0 && `${nominations} nominations`,
            ].filter(Boolean).join(" · ")}
          >
            <AwardList awards={awards} />
          </Modal>
        </>
      )}
    </section>
    </Reveal>
  );
}
