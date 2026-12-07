import { useState } from "react";
import { focusRing } from "../../utils/projectHelpers";

/** Shows the first `initial` items, with a "+N more" toggle for the rest. */
export default function ExpandableList({ items, initial = 1, label }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = items.length - initial;
  const shown = expanded ? items : items.slice(0, initial);

  return (
    <>
      <ul className="flex flex-col gap-1">
        {shown.map((item) => (
          <li key={item} className="font-sans text-[15px] font-semibold text-ink md:text-base">
            {item}
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((e) => !e)}
          className={`mt-1 min-h-8 cursor-pointer self-start rounded-full border border-line bg-paper px-3 font-sans text-[13px] font-semibold text-brand hover:bg-line ${focusRing}`}
        >
          {expanded ? "Show less" : `+${hiddenCount} more`}
          <span className="sr-only"> {label}</span>
        </button>
      )}
    </>
  );
}
