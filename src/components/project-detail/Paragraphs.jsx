import { toParagraphs } from "../../utils/projectHelpers";

/** Turns a block of text into one <p> per paragraph (split on blank lines). */
export default function Paragraphs({ text }) {
  return (
    <div className="flex flex-col gap-3.5">
      {toParagraphs(text).map((paragraph, i) => (
        // Index keys are fine here: the list is static and never reordered.
        <p key={i} className="font-sans text-base leading-relaxed text-ink-muted md:text-[17px]">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
