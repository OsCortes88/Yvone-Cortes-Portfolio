import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  // { to: "/about", label: "About" },
];
// Re-enable with the "Get in touch" button below once the Contact page exists
// const contact = { to: "/contact", label: "Get in touch" };

const pageTitles = {
  "/": "Home",
  "/projects": "Projects",
  "/about": "About",
  "/contact": "Contact",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close the mobile menu whenever the route changes (during render, not in an effect)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // Update the tab title whenever the route changes
  useEffect(() => {
    const pageName = pageTitles[pathname] ?? "Projects";
    document.title = `${pageName} - Yvone Cortes`;
  }, [pathname]);

  // Close the mobile menu on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // NavLink marks a link active for its own page AND everything under it
  // (/projects stays highlighted on /projects/some-slug). aria-current="page"
  // should mean "this exact page", so section matches get "true" instead.
  // NavLink only applies the attribute while the link is active.
  const currentFor = (to) => (pathname === to ? "page" : "true");

  const linkStyles = ({ isActive }) =>
    [
      "block md:inline-block py-2 transition-colors border-b-3",
      isActive
        ? "text-ink border-peach"
        : "text-ink-muted border-transparent hover:text-ink",
      focusRing,
    ].join(" ");

  // const contactStyles =
  //   `inline-flex items-center justify-center rounded-full bg-brand px-5 py-2.5 ` +
  //   `font-semibold text-white transition-colors hover:bg-brand-hover ${focusRing}`;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-line bg-paper/95 backdrop-blur-sm text-ink">
      <div className="mx-auto max-w-300 px-5 md:px-10 py-3 flex items-center justify-between">
        {/* Logo + wordmark */}
        <NavLink
          to="/"
          className={`flex items-center gap-3 min-h-11 rounded-md ${focusRing}`}
        >
          <img
            className="h-10 w-10 rounded-lg object-cover"
            src={`${import.meta.env.BASE_URL}icons/YCVisuals.png`}
            alt=""
          />
          <span className="shadow-into-light text-2xl md:text-[26px] leading-none">
            Yvone Cortes
          </span>
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 text-[15px]">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkStyles} aria-current={currentFor(to)}>
              {label}
            </NavLink>
          ))}
          {/* <NavLink to={contact.to} className={contactStyles}>
            {contact.label}
          </NavLink> */}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          className={`md:hidden flex h-11 w-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-line ${focusRing}`}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Animated mobile dropdown */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`md:hidden grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col text-center gap-1 border-t border-line bg-paper px-5 pt-2 pb-5">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className={linkStyles} aria-current={currentFor(to)}>
                {label}
              </NavLink>
            ))}
            {/* <NavLink to={contact.to} className={`${contactStyles} mt-3 w-full`}>
              {contact.label}
            </NavLink> */}
          </div>
        </div>
      </div>
    </nav>
  );
}
