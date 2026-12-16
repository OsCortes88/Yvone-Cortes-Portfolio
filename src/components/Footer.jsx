import { Link, useLocation } from "react-router-dom";
import { Clapperboard, Popcorn, UserRound } from "lucide-react";
import { projects } from "../data/projects";
import { SITE_NAME, socials } from "../data/site";
import {
  focusRing,
  getFeaturedProjects,
  projectPath,
} from "../utils/projectHelpers";

// Static data: work it out once, not on every render. Same ranking as the
// Projects page, so changing `featured` in projects.js updates the footer too.
const featured = getFeaturedProjects(projects).slice(0, 3);

// The site's "table of contents". A #hash must match a section id on that page.
// `icon` = any lucide-react icon (lucide.dev/icons).
const columns = [
  {
    id: "footer-start",
    title: "Scene one",
    icon: Clapperboard,
    links: [
      { to: "/", label: "Home" },
      { to: "/#services", label: "What I do" },
      { to: "/#testimonials", label: "Testimonials" },
      { to: "/contact", label: "Get in touch" },
    ],
  },
  {
    id: "footer-about",
    title: "Meet Yvone",
    icon: UserRound,
    links: [
      { to: "/about", label: "My story" },
      { to: "/about#toolkit", label: "Toolkit" },
      { to: "/about#filmography", label: "Filmography" },
      { to: "/resume", label: "Resume" },
    ],
  },
  {
    id: "footer-projects",
    title: "Worth the watch",
    icon: Popcorn,
    links: [
      ...featured.map(({ slug, title }) => ({ to: projectPath(slug), label: title })),
      { to: "/projects#genres", label: "Browse by genre" },
      { to: "/projects", label: "See all projects", arrow: true },
    ],
  },
];

// 44px tall on phones (thumb-sized), tighter from md up.
const linkStyles = `inline-flex min-h-11 items-center rounded-sm underline-offset-4 transition-colors hover:text-brand hover:underline md:min-h-9 ${focusRing}`;

function FooterLink({ to, children }) {
  const { pathname, hash } = useLocation();

  // <ScrollToTop> only runs when the URL changes. If you're already at this
  // link's URL, nothing would happen on click, so scroll here instead.
  const scrollIfAlreadyHere = () => {
    if (to !== pathname + hash) return;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  };

  return (
    <Link to={to} onClick={scrollIfAlreadyHere} className={linkStyles}>
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white font-sans text-[15px] text-ink-muted">
      <div className="mx-auto max-w-300 px-5 md:px-10">
        {/* Phone: two short columns, projects full width below. md+: three across. */}
        <nav
          aria-label="Footer"
          className="justify-center grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-3 md:gap-10 md:py-14"
        >
          {columns.map(({ id, title, icon: Icon, links }) => (
            <div key={id} className="min-w-0 last:col-span-2 md:last:col-span-1">
              <h2 id={id} className="mb-2 flex items-center gap-2 text-[22px] leading-tight whitespace-nowrap text-ink md:text-[26px]">
                <Icon aria-hidden="true" className="h-5.5 w-5.5 shrink-0 text-periwinkle" strokeWidth={1.75} />
                {title}
              </h2>
              <ul aria-labelledby={id}>
                {links.map(({ to, label, arrow }) => (
                  <li key={to}>
                    <FooterLink to={to}>
                      {label}
                      {arrow && <span aria-hidden="true">&nbsp;→</span>}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom bar, like the mocks: © left, socials right (stacked on phones) */}
        <div className="flex flex-col-reverse items-center gap-2 border-t border-line py-5 text-sm sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
          <ul aria-label="Social profiles" className="flex flex-wrap justify-center gap-x-2 sm:-mr-2">
            {socials.map(({ label, href, icon }) => (
              <li key={label}>
                {/* 28px icon in a 44px tap area. sm:-mr-2 above lines the last icon up with the edge. */}
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`grid h-11 min-w-11 place-items-center rounded-md transition-transform hover:scale-115 motion-reduce:transition-none ${focusRing}`}
                >
                  {icon ? (
                    <img
                      src={`${import.meta.env.BASE_URL}${icon}`}
                      alt={label}
                      width={28}
                      height={28}
                      className="h-7 w-7"
                    />
                  ) : (
                    label
                  )}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
