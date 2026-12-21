import { ArrowUpRight, Download } from "lucide-react";
import ContactForm from "../components/contact/ContactForm";
import Footer from "../components/Footer";
import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";
import { RESUME_FILE, socials } from "../data/site";

// Links sit on the dark banner, so they get a white focus ring (same as About)
const rowLink =
  "group flex min-h-11 items-center justify-between font-sans text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const rowLabel = "underline-offset-4 group-hover:underline";

export default function Contact() {
  return (
    <>
      <PageMeta {...pageMeta.contact} />

      <main className="bg-paper text-ink">
        {/* Phone/tablet: one centered column. lg+: side by side, form wider (1 : 1.4).
            Both cards stretch to the same height, so the left side never looks empty. */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 px-3 py-10 sm:px-5 md:px-10 md:py-14 lg:max-w-300 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-8">
          {/* Same purple overlay as Home and About, so white text passes contrast */}
          <div
            className="flex flex-col gap-7 rounded-2xl bg-cover bg-center p-6 text-white md:p-9"
            style={{
              backgroundImage: `linear-gradient(rgba(50,52,128,.6), rgba(50,52,128,.6)), url(${import.meta.env.BASE_URL}banner.webp)`,
            }}
          >
            <div>
              <h1 className="mb-4 text-6xl leading-[1.05] md:text-7xl">Let&apos;s make something.</h1>
              <p className="text-[17px] leading-relaxed text-white/90">
                Questions, collaborations, or a role you think I&apos;d fit: send a note and
                I&apos;ll get back to you soon.
              </p>
            </div>

            <p className="text-[15px] text-white/90">
              English · <span lang="es">Español</span>
            </p>

            {/* mt-auto: pushes the links to the bottom of the card */}
            <ul className="flex flex-col gap-2.5 border-t border-white/40 pt-6">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={rowLink}>
                    <span className={rowLabel}>
                      {label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`${import.meta.env.BASE_URL}${RESUME_FILE}`}
                  download="Yvone-Cortes-Resume.pdf"
                  className={rowLink}
                >
                  <span className={rowLabel}>Download resume (PDF)</span>
                  <Download aria-hidden="true" className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </main>

      <Footer />
    </>
  );
}
