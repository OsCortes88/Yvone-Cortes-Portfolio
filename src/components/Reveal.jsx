import { useRef, useEffect, useState } from "react";
import { SLIDE_FROM } from "../data/slideDirections";

export default function Reveal({
  children,
  className = "",
  direction = SLIDE_FROM.bottom,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`grid
        transition-all duration-1200 ease-out
        ${visible ? "opacity-100 translate-y-0" : `opacity-0 ${direction}`}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
