import { useEffect, useRef, useState } from "react";
import { SLIDE_FROM } from "../data/slideDirections";

/**
 * Fades its children in (and slides them from `direction`) the first time
 * they scroll into view, then stops watching. Don't use it on above-the-fold
 * content like a hero: hiding it delays the page's main content on load.
 *
 * direction: a SLIDE_FROM value. Use left/right only on narrow items: a
 *            full-width block shifted sideways overflows the screen on phones.
 * delay:     ms before it starts, for staggering items in a row (i * 100).
 * as:        the element to render ("div" by default; "li" inside a list).
 *
 * Reduced motion: shown right away, no movement. Print: always shown.
 */
export default function Reveal({
  children,
  className = "",
  direction = SLIDE_FROM.bottom,
  delay = 0,
  as: Tag = "div",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Trigger once it's 48px into the screen, so the fade is actually seen.
      { rootMargin: "0px 0px -48px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-none motion-reduce:opacity-100 motion-reduce:transition-none print:translate-none print:opacity-100 ${
        visible ? "" : `opacity-0 ${direction}`
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
