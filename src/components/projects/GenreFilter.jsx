import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { focusRing } from "../../utils/projectHelpers";

/**
 * Row of toggle buttons for picking one genre.
 * aria-pressed tells screen readers which one is on.
 *
 * Sits on the right, shows at most `maxVisible` buttons, and scrolls sideways
 * for the rest (swipe, trackpad, shift+wheel, or Tab through them).
 *
 * @param {{ id: string, label: string }[]} props.options
 * @param {string}   props.value     id of the active option
 * @param {(id: string) => void} props.onChange
 * @param {string}   [props.label]   Names the group for screen readers.
 * @param {number}   [props.maxVisible]  Buttons visible before scrolling.
 */
export default function GenreFilter({
  options,
  value,
  onChange,
  label = "Filter projects by genre",
  maxVisible = 4,
}) {
  const scrollerRef = useRef(null);
  const [maxWidth, setMaxWidth] = useState(); // undefined = no limit
  const [edges, setEdges] = useState({ start: false, end: false }); // more to scroll that way?

  // Fade an edge only when there's more to scroll that way.
  const updateEdges = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const start = el.scrollLeft > 1;
    const end = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  };

  // Buttons have different widths, so "4 buttons wide" has to be measured:
  // the right edge of the 4th button (plus the row's padding) = the max width.
  // Re-measured on resize and when the web font loads (it changes text widths).
  useLayoutEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const measure = () => {
      const buttons = el.children;
      if (buttons.length <= maxVisible) {
        setMaxWidth(undefined);
      } else {
        const last = buttons[maxVisible - 1];
        const padRight = parseFloat(getComputedStyle(el).paddingRight) || 0;
        setMaxWidth(last.offsetLeft + last.offsetWidth + padRight);
      }
      updateEdges();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const button of el.children) observer.observe(button);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [options, maxVisible]);

  // When the active button is partly hidden (e.g. picked after scrolling),
  // scroll just enough to show it. Only moves the row, never the page.
  useEffect(() => {
    const el = scrollerRef.current;
    const active = el?.querySelector('[aria-pressed="true"]');
    if (!active) return;
    const left = active.offsetLeft - 4;
    const right = active.offsetLeft + active.offsetWidth + 4;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduceMotion ? "auto" : "smooth";
    if (left < el.scrollLeft) el.scrollTo({ left, behavior });
    else if (right > el.scrollLeft + el.clientWidth)
      el.scrollTo({ left: right - el.clientWidth, behavior });
  }, [value]);

  if (options.length < 2) return null; // nothing to choose between

  return (
    // Phones: its own full-width row under the heading. md+: fills the space next
    // to the heading (flex-1 + min-w-0, so the hidden buttons' width can't push it
    // onto its own line). justify-end keeps the buttons on the right either way.
    <div className="flex w-full min-w-0 justify-end md:w-auto md:flex-1">
      <div
        ref={scrollerRef}
        role="group"
        aria-label={label}
        onScroll={updateEdges}
        // min(): never wider than the screen, even if 4 buttons are.
        style={{ maxWidth: maxWidth ? `min(${maxWidth}px, 100%)` : undefined }}
        // p-1: room for the focus outline, which overflow would otherwise clip.
        // Hidden scrollbar; the faded edges show there's more to scroll.
        className={`relative flex snap-x snap-mandatory scroll-px-1 gap-2 overflow-x-auto overscroll-x-contain p-1 scrollbar-none [&::-webkit-scrollbar]:hidden`}
      >
        {options.map((option) => {
          const isActive = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option.id)}
              className={`min-h-11 shrink-0 snap-start cursor-pointer rounded-full border px-4 font-sans text-sm font-semibold whitespace-nowrap transition-colors ${focusRing} ${
                isActive
                  ? "border-ink bg-brand text-paper"
                  : "border-line bg-white text-ink-muted hover:border-ink-muted hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}