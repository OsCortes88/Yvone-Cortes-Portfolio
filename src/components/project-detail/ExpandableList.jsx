import { useState } from "react";
import { focusRing } from "../../utils/projectHelpers";

/** Shows the first `initial` items, with a "+N more" toggle for the rest. */
export default function ExpandableList({ items, initial = 1, label }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = items.length - initial;
  const shown = expanded ? items : items.slice(0, initial);

  return (
    <>
      {/* Chips: the modal X button's look (paper fill, line border) at the
          skills chips' size. Not interactive, so no hover state. */}
      <ul className="flex flex-wrap gap-1.5">
        {shown.map((item) => (
          <li
            key={item}
            className="rounded-full border border-line bg-paper px-3 py-1 font-sans text-[13px] text-ink"
          >
            {item}
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((e) => !e)}
          className={`inline-flex min-h-8 cursor-pointer items-center self-start rounded font-sans text-[13px] font-semibold text-brand underline-offset-4 hover:text-brand-hover hover:underline ${focusRing}`}
        >
          {expanded ? "Show less" : `+${hiddenCount} more`}
          <span className="sr-only"> {label}</span>
        </button>
      )}
    </>
  );
}
