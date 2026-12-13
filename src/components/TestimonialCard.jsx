import { Quote } from "lucide-react";
import { toParagraphs } from "../utils/projectHelpers";

/**
 * One slide of the testimonial carousel. The review always shows in full,
 * split into paragraphs on blank lines.
 *
 * @param {{ name: string, profilePic: string, position: string, review: string }} props.endorser
 * @param {boolean} props.isActive  Front card. Background cards are hidden
 *                                  from screen readers and Tab (inert).
 * @param {number}  props.index     0-based position, for "2 of 3"
 * @param {number}  props.total
 */
export default function TestimonialCard({ endorser, isActive, index, total }) {
  return (
    <figure
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      aria-hidden={!isActive}
      inert={!isActive}
      className={`m-0 flex h-full flex-col gap-5 rounded-2xl bg-white p-5 sm:p-8 md:p-10 ${
        isActive ? "shadow-xl" : ""
      }`}
    >
      <figcaption className="flex items-center gap-4">
        <img
          src={endorser.profilePic}
          alt="" // the name is right next to it
          width={96}
          height={96}
          loading="lazy"
          className="h-16 w-16 shrink-0 rounded-xl object-cover md:h-24 md:w-24"
        />
        <div className="min-w-0">
          <p className="shadow-into-light text-3xl leading-tight md:text-4xl">{endorser.name}</p>
          <p className="font-sans text-sm font-semibold text-brand md:text-base">
            {endorser.position}
          </p>
          <p className="font-sans text-sm font-semibold text-peach-ink/70 md:text-base">
            @ {endorser.company}
          </p>
        </div>
      </figcaption>

      <blockquote className="m-0 flex flex-col gap-3 rounded-xl bg-[#f3f3f8] p-5 md:p-7">
        <Quote aria-hidden="true" className="h-6 w-6 rotate-180 fill-peach text-peach" />
        {toParagraphs(endorser.review).map((para, k) => (
          <p key={k} className="leading-relaxed">
            {para}
          </p>
        ))}
      </blockquote>
    </figure>
  );
}
