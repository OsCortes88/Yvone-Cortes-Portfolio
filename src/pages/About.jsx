import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import Footer from "../components/Footer";
import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";
import Reveal from "../components/Reveal";
import { toolkit } from "../data/home";
import { filmography } from "../data/filmography";
import {
  RESUME_FILE,
  SITE_NAME,
  SITE_URL,
  pageUrl,
  socials,
} from "../data/site";
import FilmographyTimeline from "../components/about/FilmographyTimeline";
import YvoneCortesProfilePic from "../assets/profilePics/yvone-full-profile.webp";

const resumeUrl = `${import.meta.env.BASE_URL}${RESUME_FILE}`;

// Header buttons sit on the dark banner, so they get a white focus ring
// (same as the Home hero).
const heroFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const heroBtn = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-sans font-semibold transition-colors ${heroFocus}`;

// Structured data: marks this as Yvone's profile page (Home already says
// who she is; this ties the About page to the same person).
const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: pageUrl("/about"),
  mainEntity: {
    "@type": "Person",
    name: SITE_NAME,
    jobTitle: "Video Editor",
    url: `${SITE_URL}/`,
    sameAs: socials.map((s) => s.href),
  },
};

export default function About() {
  return (
    <>
      <PageMeta {...pageMeta.about} />
      <script type="application/ld+json">
        {JSON.stringify(profileJsonLd)}
      </script>

      <main className="bg-paper text-ink">
        {/* ---------- Header: banner background, portrait + intro ---------- */}
        {/* Same purple overlay as Home so white text passes contrast over the
            light parts of the banner.
            Section ids (intro / toolkit / filmography) are anchor targets for
            in-page links, e.g. <Link to="/about#filmography">. scroll-mt keeps
            the heading from hiding under the sticky navbar when jumped to. */}
        <section
          id="intro"
          aria-labelledby="about-heading"
          className="scroll-mt-20 bg-cover bg-center text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(50,52,128,.6), rgba(50,52,128,.6)), url(${import.meta.env.BASE_URL}banner.webp)`,
          }}
        >
          <div className="mx-auto grid max-w-300 gap-8 px-5 py-12 md:px-10 md:py-18 lg:grid-cols-[auto_minmax(0,1fr)] lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-5">
            <h1
              id="about-heading"
              className="m-0 text-5xl text-center leading-[1.08] md:text-6xl md:text-left lg:col-start-2 lg:self-end"
            >
              First-gen video editor telling stories for my community.
            </h1>
            <img
              src={YvoneCortesProfilePic}
              alt="Portrait of Yvone Cortes"
              width={420}
              height={525}
              fetchPriority="high"
              className="aspect-4/5 w-full max-w-xs justify-self-center rounded-2xl border border-white/30 bg-[#e7e6f6] object-cover sm:max-w-sm lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:w-105 lg:self-center"
            />

            <div className="flex min-w-0 flex-col gap-5 lg:col-start-2 lg:self-start">
              <p className="max-w-2xl text-lg leading-relaxed text-white/90">
                Growing up, I watched countless behind-the-scenes videos of well-known movies. Seeing how talented people can be sparked my passion to do the same. I started making homemade LEGO movies with an old camera with my brother, and later shifted into making videos for my high school’s YouTube channel. I created and starred in many short comedy narratives, showcasing them at local film festivals. 
              </p>
              <p className="max-w-2xl text-lg leading-relaxed text-white/90">
                In college, I went from working with the camera to spending more time in the post-production phase. I quickly learned the art of video editing and knew that that is what I wanted to do. At the same time, I worked on helping students and also realized that that was another passion of mine.
              </p>
              <p className="max-w-2xl text-lg leading-relaxed text-white/90">
                Now, I look for opportunities that allow me to follow two of my passions: video editing and helping people. 
              </p>
              <p className="max-w-2xl text-lg leading-relaxed text-white/90">
                Follow me to see my journey and how far I can go!
              </p>
              {/* Phone: full-width stacked buttons. sm+: side by side. */}
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={resumeUrl}
                  download="Yvone-Cortes-Resume.pdf"
                  className={`${heroBtn} bg-white text-brand-hover hover:bg-paper`}
                >
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Download resume
                  <span className="sr-only"> (PDF)</span>
                </a>
                <Link
                  to="/projects"
                  className={`${heroBtn} border border-white/80 text-white hover:bg-white/15`}
                >
                  See my work
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Toolkit (same data as the Home page) ---------- */}
        <section
          id="toolkit"
          aria-labelledby="toolkit-heading"
          className="mx-auto max-w-300 scroll-mt-20 px-5 py-10 md:px-10"
        >
          <Reveal>
            <h2 id="toolkit-heading" className="mb-6 text-center text-5xl">
              Toolkit
            </h2>
          </Reveal>
          {/* Phone: 1 column, tablet: 2. Desktop: one row with a column per
              category, however many there are (grid-flow-col + auto-cols-fr). */}
          <ul className="grid gap-5 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {/* Same card as Home's toolkit, colors flipped: Home's cards are
                paper on a white section, this section is paper, so the cards
                are white and the tool tags are paper. */}
            {/* Each card fades in, 100ms after the one before it */}
            {toolkit.map(({ category, icon: Icon, tools }, i) => (
              <Reveal
                as="li"
                key={category}
                delay={i * 100}
                className="flex flex-col gap-4 rounded-2xl bg-white p-6"
              >
                <h3 className="flex items-center gap-3 font-sans text-lg font-bold text-ink">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eeeefa] text-brand"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  {category}
                </h3>
                {/* Plain tags (no border) so they don't look clickable */}
                <ul className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-md bg-paper px-2.5 py-1 font-sans text-sm text-ink-muted"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* ---------- Filmography timeline ---------- */}
        {/* Same classes as the Toolkit section: max-w-300 with the padding
            inside it, so both line up with the same left/right edges. */}
        <section
          id="filmography"
          aria-labelledby="filmography-heading"
          className="mx-auto max-w-300 scroll-mt-20 px-5 py-10 md:px-10"
        >
          <Reveal>
            <h2 id="filmography-heading" className="mb-8 text-center text-5xl">
              Filmography
            </h2>
          </Reveal>

          <FilmographyTimeline items={filmography} />
        </section>
      </main>

      <Footer />
    </>
  );
}
