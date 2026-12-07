import { colaborators } from "../../data/colaborator";
import defaultAvatar from "../../assets/profilePics/default-user.svg";
import { colaboratorLink } from "../../utils/projectHelpers";

const avatarSizes = { sm: "size-8", md: "size-10" };

/** Round avatar + name (linked to portfolio or LinkedIn) + optional subtitle. */
export default function ColaboratorRow({ colaboratorId, subtitle, size = "md" }) {
  // Unknown id: show the id itself so a typo is visible instead of crashing.
  const colaborator = colaborators[colaboratorId] ?? { name: colaboratorId };
  const href = colaboratorLink(colaborator);

  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <img
        src={colaborator.photo ?? defaultAvatar}
        alt=""
        loading="lazy"
        className={`${avatarSizes[size]} shrink-0 rounded-full bg-line object-cover`}
      />
      <div className="flex min-w-0 flex-col">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate font-sans text-[15px] font-semibold text-brand hover:text-brand-hover hover:underline"
          >
            {colaborator.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <span className="truncate font-sans text-[15px] font-semibold text-ink">
            {colaborator.name}
          </span>
        )}
        {subtitle && (
          <span className="truncate font-sans text-[13px] text-ink-muted">{subtitle}</span>
        )}
      </div>
    </div>
  );
}
