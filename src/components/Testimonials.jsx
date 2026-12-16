import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialCard from "./TestimonialCard";
import { endorsers } from "../data/testimonials";
import { focusRing } from "../utils/projectHelpers";
import Reveal from "./Reveal";

const SWIPE_PX = 50;

/**
 * Stacked carousel (each slide is a <TestimonialCard>): the active testimonial in front, its neighbors peeking out
 * behind it, smaller and faded. Full review text, never shortened.
 *
 * Every card sits in the same grid cell (col-start-1 row-start-1), so the
 * section is as tall as the longest review automatically: no fixed height to
 * update when a new testimonial comes in.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const startX = useRef(null);
  const n = endorsers.length;
  if (n === 0) return null;

  const go = (i) => setActive((i + n) % n);

  // -1 = left of the active card, 0 = active, 1 = right (wraps around)
  const offsetOf = (i) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  const onPointerDown = (e) => (startX.current = e.clientX);
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > SWIPE_PX) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full scroll-mt-17 bg-[#eeeefa] px-5 py-14 md:px-10 md:py-20"
    >
      <Reveal>
        <h2
          id="testimonials-heading"
          className="mb-10 text-center text-5xl md:text-6xl"
        >
          Testimonials
        </h2>
      </Reveal>

      <Reveal>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (startX.current = null)}
          // pan-y: vertical scrolling still works, sideways drags are ours
          className="grid touch-pan-y overflow-x-clip [--shift:150px] sm:[--shift:220px] md:[--shift:340px] lg:[--shift:430px]"
        >
          {endorsers.map((e, i) => {
            const d = offsetOf(i);
            const isActive = d === 0;
            const isNeighbor = Math.abs(d) === 1;

            return (
              // Side cards: a click brings them forward. Mouse/touch shortcut only;
              // keyboard users have the arrows and dots below.
              <div
                key={e.name}
                onClick={isActive ? undefined : () => go(i)}
                style={{
                  transform: `translateX(calc(${d} * var(--shift))) scale(${isActive ? 1 : 0.82})`,
                }}
                className={`col-start-1 row-start-1 mx-auto w-[85%] max-w-190 origin-top transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none ${
                  isActive
                    ? "z-10 opacity-100"
                    : `z-0 cursor-pointer ${isNeighbor ? "opacity-45" : "pointer-events-none opacity-0"}`
                }`}
              >
                <TestimonialCard
                  endorser={e}
                  isActive={isActive}
                  index={i}
                  total={n}
                />
              </div>
            );
          })}
        </div>
      </Reveal>

      {n > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous testimonial"
            className={`grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-[#b9baeb] bg-white text-brand transition-colors hover:bg-brand hover:text-paper ${focusRing}`}
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>

          <ul className="flex items-center">
            {endorsers.map((e, i) => (
              <li key={e.name}>
                {/* 44px tap area around a small dot */}
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Testimonial from ${e.name}`}
                  aria-current={i === active}
                  className={`group grid h-11 w-8 cursor-pointer place-items-center rounded-full ${focusRing}`}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-3 rounded-full transition-all ${
                      i === active
                        ? "w-7 bg-brand"
                        : "w-3 bg-[#b9baeb] group-hover:bg-periwinkle"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next testimonial"
            className={`grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-[#b9baeb] bg-white text-brand transition-colors hover:bg-brand hover:text-paper ${focusRing}`}
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Announces the change for screen readers (the cards themselves are hidden/shown) */}
      <p aria-live="polite" className="sr-only">
        Testimonial {active + 1} of {n}: {endorsers[active].name}
      </p>
    </section>
  );
}
