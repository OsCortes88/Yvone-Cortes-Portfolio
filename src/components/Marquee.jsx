import { useLayoutEffect, useRef, useState } from "react";
// PAUSE: imports for the pause button
// import { Pause, Play } from "lucide-react";
// import { focusRing } from "../utils/projectHelpers";

/**
 * Endless scrolling row (logo strip / "Edited for" banner).
 *
 * @param {Object}   props
 * @param {any[]}    props.items
 * @param {(item: any) => import("react").ReactNode} props.renderItem
 * @param {(item: any) => string} [props.getKey]
 * @param {"left"|"right"} [props.direction]  Which way the items travel.
 * @param {number}   [props.speed]            Pixels per second. Same speed on every screen size.
 * @param {string}   props.label              Names the list for screen readers.
 *
 * How the loop works:
 * The track holds two identical halves. The animation slides it by exactly
 * -50% (one half), then restarts at 0, which looks identical, so there's no
 * jump. Each half must be at least as wide as the visible area, or empty space
 * shows before the restart. So we measure: if one set of items is narrower
 * than the container, each half repeats the set until it's wide enough.
 *
 * Accessibility:
 * - Screen readers get one plain list (sr-only), read once. The moving track
 *   is aria-hidden, so the repeats aren't read out.
 * - prefers-reduced-motion: the track is hidden and that same list shows as a
 *   still, centered, wrapping row instead.
 *
 * PAUSE (currently OFF, the row slides nonstop):
 * WCAG 2.2.2 asks that anything moving for more than 5 seconds can be paused.
 * To turn pausing back on, uncomment the imports at the top and every block
 * marked "PAUSE" below (state, track classes, button). The button pauses on
 * click; hover and keyboard focus pause it too.
 */
export default function Marquee({
  items,
  renderItem,
  getKey = (item) => item.name,
  direction = "left",
  speed = 40,
  label,
}) {
  const containerRef = useRef(null);
  const setRef = useRef(null); // one set of items, used only for measuring
  const [repeat, setRepeat] = useState(1); // sets per half
  const [halfWidth, setHalfWidth] = useState(0);
  // PAUSE: state for the pause button
  // const [paused, setPaused] = useState(false);

  // Re-measure when the container resizes (rotate phone, resize window) and
  // when a logo finishes loading (its width is 0 until then).
  useLayoutEffect(() => {
    const container = containerRef.current;
    const set = setRef.current;
    if (!container || !set) return;

    const measure = () => {
      const setWidth = set.getBoundingClientRect().width;
      if (!setWidth) return;
      const sets = Math.max(1, Math.ceil(container.clientWidth / setWidth));
      setRepeat(sets);
      setHalfWidth(setWidth * sets);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(set);
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  // PAUSE: hover / keyboard focus / button pausing (add to the track's classes)
  // const pauseClasses = `group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] ${
  //   paused ? "[animation-play-state:paused]" : ""
  // }`;
  const pauseClasses = "";

  // Gap between logos. pr-* matches gap-x-* so the space where one set ends
  // and the next begins is the same as between any two logos.
  const rowClass = "flex shrink-0 items-center gap-x-16 pr-16 md:gap-x-32 md:pr-32";

  const renderSet = (setIndex) =>
    items.map((item) => (
      <div key={`${setIndex}-${getKey(item)}`} className="shrink-0">
        {renderItem(item)}
      </div>
    ));

  const half = (h) => (
    <div className={rowClass}>
      {Array.from({ length: repeat }, (_, r) => renderSet(`${h}-${r}`))}
    </div>
  );

  return (
    <div className="flex items-center gap-2">
      {/* Screen readers: one plain list. Reduced motion: the same list, shown still. */}
      <ul
        aria-label={label}
        className="sr-only motion-reduce:not-sr-only motion-reduce:flex motion-reduce:flex-1 motion-reduce:flex-wrap motion-reduce:items-center motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-3"
      >
        {items.map((item) => (
          <li key={getKey(item)}>{renderItem(item)}</li>
        ))}
      </ul>

      {/* The fade at both edges is a mask, so it works on any background */}
      <div
        ref={containerRef}
        aria-hidden="true"
        className="group relative min-w-0 flex-1 overflow-hidden mask-x-from-90% mask-x-to-100% motion-reduce:hidden"
      >
        {/* Off-screen copy of one set, only for measuring its width */}
        <div ref={setRef} className={`${rowClass} invisible absolute w-max`}>
          {renderSet("measure")}
        </div>

        <div
          style={{
            // Time for one half to pass = its width / speed, so the speed in
            // px/s stays the same no matter how many logos or how wide the screen.
            // Set directly (not through a CSS variable in @theme): theme variables
            // live on :root, so a var() inside them can't see a value set here.
            animationDuration: halfWidth ? `${halfWidth / speed}s` : undefined,
          }}
          className={`flex w-max animate-marquee ${
            direction === "right" ? "[animation-direction:reverse]" : ""
          } ${pauseClasses}`}
        >
          {half("a")}
          {half("b")}
        </div>
      </div>

      {/* PAUSE: the pause / play button
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={`Pause ${label}`}
        className={`grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-ink-muted transition-colors hover:bg-line hover:text-ink motion-reduce:hidden ${focusRing}`}
      >
        {paused ? (
          <Play aria-hidden="true" className="h-4 w-4" />
        ) : (
          <Pause aria-hidden="true" className="h-4 w-4" />
        )}
      </button>
      */}
    </div>
  );
}
