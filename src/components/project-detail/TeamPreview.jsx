import { useState } from "react";
import Modal from "./Modal";
import ColaboratorRow from "./ColaboratorRow";
import CreditsList from "./CreditsList";
import { flattenCredits, focusRing } from "../../utils/projectHelpers";

const PREVIEW_COUNT = 1;

/** Team column: first colaborator, "View all" opens the full credits modal. */
export default function TeamPreview({ credits, projectTitle }) {
  const [open, setOpen] = useState(false);
  const all = flattenCredits(credits);

  return (
    <>
      <ul className="flex flex-col gap-2.5">
        {all.slice(0, PREVIEW_COUNT).map((credit, i) => (
          <li key={`${credit.colaborator}-${i}`}>
            <ColaboratorRow
              colaboratorId={credit.colaborator}
              size="sm"
              subtitle={credit.character ? `${credit.role} · ${credit.character}` : credit.role}
            />
          </li>
        ))}
      </ul>

      {/* Only needed when the preview isn't already showing everyone */}
      {all.length > PREVIEW_COUNT && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`mt-1 min-h-8 cursor-pointer self-start rounded-full border border-line bg-paper px-3 font-sans text-[13px] font-semibold text-brand hover:bg-line max-lg:min-h-11 max-lg:w-full ${focusRing}`}
        >
          View all {all.length}
          <span className="sr-only"> credits</span>
        </button>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Credits"
        subtitle={`${projectTitle} · ${all.length} credits · ${credits.length} roles`}
      >
        <CreditsList credits={credits} />
      </Modal>
    </>
  );
}
