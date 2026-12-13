import { Download, ExternalLink } from "lucide-react";
import Footer from "../components/Footer";
import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";
import { RESUME_FILE } from "../data/site";
import { focusRing } from "../utils/projectHelpers";

const pdfUrl = `${import.meta.env.BASE_URL}${RESUME_FILE}`;

const btn = `inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-sans font-semibold transition-colors ${focusRing}`;

export default function Resume() {
  return (
    <>
      <PageMeta {...pageMeta.resume} />

      <main className="bg-paper text-ink">
        <div className="mx-auto max-w-300 px-5 py-10 md:px-10 md:py-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h1 className="m-0 text-6xl md:text-7xl">Resume</h1>
            <div className="flex flex-wrap gap-3">
              <a href={pdfUrl} download="Yvone-Cortes-Resume.pdf" className={`${btn} bg-brand text-white hover:bg-brand-hover`}>
                <Download aria-hidden="true" className="h-4 w-4" />
                Download PDF
              </a>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener"
                className={`${btn} border border-[#c9c6e2] bg-white text-ink hover:border-ink-muted`}
              >
                Open in new tab
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          {/* Browsers with a built-in PDF viewer show it here. Phones (iOS shows
              only page 1, many Android browsers show nothing) get the fallback. */}
          <object
            data={pdfUrl}
            type="application/pdf"
            aria-label="Yvone Cortes resume (PDF)"
            className="h-[85dvh] w-full rounded-2xl border border-line bg-white"
          >
            <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
              <p className="font-sans text-ink-muted">
                Your browser can&apos;t show the PDF here.
              </p>
              <a href={pdfUrl} target="_blank" rel="noopener" className={`${btn} bg-brand text-white hover:bg-brand-hover`}>
                Open the resume
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </div>
          </object>
        </div>
      </main>

      <Footer />
    </>
  );
}
