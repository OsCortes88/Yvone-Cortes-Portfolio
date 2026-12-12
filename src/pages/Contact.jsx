import Footer from "../components/Footer";
import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";
import { socials } from "../data/site";
import { focusRing } from "../utils/projectHelpers";

// TODO: placeholder until the contact form is built.
export default function Contact() {
  return (
    <>
      <PageMeta {...pageMeta.contact} />

      <main className="bg-paper text-ink">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-20 text-center md:py-28">
          <h1 className="m-0 text-6xl md:text-7xl">Get in touch</h1>
          <p className="font-sans text-lg leading-relaxed text-ink-muted">
            A contact form is on its way. In the meantime, you can reach Yvone here:
          </p>
          <ul className="flex flex-wrap justify-center gap-3">
            {socials.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 items-center rounded-full border border-brand px-6 font-sans font-semibold text-brand transition-colors hover:bg-brand hover:text-white ${focusRing}`}
                >
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>

      <Footer />
    </>
  );
}
