import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { focusRing } from "../../utils/projectHelpers";

/**
 * Native <dialog> modal. showModal() gives us focus trapping, Esc to close,
 * an inert page behind it and the ::backdrop for free.
 * Closes on: the X button, Esc, or a click on the backdrop (not the panel).
 */
export default function Modal({ open, onClose, title, subtitle, children }) {
  const ref = useRef(null);
  const titleId = useId(); // unique per modal: credits + awards can both be on the page

  // Keep the native dialog in sync with React state. The `.open` checks matter:
  // showModal() on an already-open dialog throws (StrictMode runs effects twice).
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose} // fires on Esc and on dialog.close()
      // The backdrop is part of the <dialog> element itself, so a click there has
      // e.target === the dialog. Clicks inside the panel land on its children.
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[85dvh] w-[calc(100%-24px)] max-w-190 rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/55"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line py-4 pr-4 pl-5 md:py-5 md:pr-5 md:pl-6">
          <div className="min-w-0">
            <h2 id={titleId} className="font-sans text-lg font-bold leading-snug md:text-xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 font-sans text-sm text-ink-muted">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-paper text-ink hover:bg-line ${focusRing}`}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        {/* overscroll-contain: hitting the end of the list doesn't scroll the page */}
        <div className="overflow-y-auto overscroll-contain p-5 md:p-6">{children}</div>
      </div>
    </dialog>
  );
}
