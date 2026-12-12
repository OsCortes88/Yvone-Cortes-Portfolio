import { Link } from "react-router-dom";
import { ExternalLink, FileText } from "lucide-react";
import Footer from "../components/Footer";
import PageMeta from "../components/PageMeta";
import Marquee from "../components/Marquee";
import Testimonials from "../components/Testimonials";
import VideoPlayer from "../components/VideoPlayer";
import SelectedWork from "../components/SelectedWork";
import { pageMeta } from "../data/pageMeta";
import { SITE_NAME, SITE_URL, socials } from "../data/site";
import {
  clients,
  hero,
  reel,
  services,
  toolkit,
  youtubeWatchUrl,
} from "../data/home";
import { focusRing, pillFillFromLeft } from "../utils/projectHelpers";
import YvoneCortesProfilePic from "../assets/profilePics//yvone-cortes-pic.png";

// Hero buttons sit on the dark banner: white fill / white outline, white focus ring
// (the brand-purple ring wouldn't show against the purple overlay).
const heroFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  const heroPrimaryBtn = `inline-flex min-h-12 items-center gap-2 rounded-full border border-white/80 px-6 font-sans font-semibold text-white transition-colors hover:bg-white/15 ${heroFocus}`;
const heroSecondaryBtn = `inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-sans font-semibold text-brand-hover transition-colors hover:bg-paper ${heroFocus}`;

// Structured data: tells Google this site is about a person and links her
// profiles to it (can show up in search results / knowledge panel).
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: "Video Editor",
  url: `${SITE_URL}/`,
  sameAs: socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      {/* No title: the home page tab is just "Yvone Cortes" */}
      <PageMeta {...pageMeta.home} />
      <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>

      <main className="bg-paper text-ink">
        {/* ---------- Hero: name + reel above the fold ---------- */}
        {/* Phone: name → reel → pitch + buttons (stacked, like the mock).
            lg+: name and pitch on the left, reel spanning both rows on the right.
            The DOM is already in phone order, so screen readers and Tab follow it. */}
        {/* Banner behind the hero, with the same purple overlay as the Projects
            page so white text stays readable over the light parts of the image. */}
        <section
          aria-labelledby="hero-heading"
          className="bg-cover bg-center text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(50,52,128,.55), rgba(50,52,128,.55)), url(${import.meta.env.BASE_URL}banner.webp)`,
          }}
        >
          <div className="mx-auto grid max-w-300 gap-6 px-5 py-10 md:gap-8 md:px-10 md:py-18 lg:grid-cols-[1fr_1.3fr] lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-5">
            <div className="flex flex-col gap-3 lg:self-end">
              <h1
                id="hero-heading"
                className="m-0 text-6xl leading-none md:text-7xl lg:text-8xl"
              >
                Yvone Cortes
              </h1>
              <p className="font-sans text-lg font-semibold text-white md:text-xl">
                {hero.roles}
              </p>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-2xl bg-ink shadow-xl md:rounded-3xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              <VideoPlayer youtubeId={reel.youtubeId} title={reel.title} />
            </div>

            <div className="flex flex-col gap-6 lg:self-start">
              <p className="max-w-xl font-sans text-lg leading-relaxed text-white/90">
                {hero.pitch}
              </p>

              {/* Phone: full-width stacked buttons (easy thumb targets). sm+: side by side. */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={youtubeWatchUrl(reel.youtubeId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${heroPrimaryBtn} justify-center`}
                >
                  Watch {reel.year} reel
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                  <span className="sr-only">
                    {" "}
                    on YouTube (opens in a new tab)
                  </span>
                </a>
                <Link
                  to="/resume"
                  className={`${heroSecondaryBtn} justify-center`}
                >
                  <FileText aria-hidden="true" className="h-4 w-4" />
                  View Resume
                </Link>
              </div>
            </div>
          </div>
        </section>

{/* ---------- Hello ---------- */}
        <section
          aria-labelledby="hello-heading"
          className="w-full bg-gray-100 px-5 py-14 md:px-10 md:py-20"
        >
          <div className="mx-auto grid w-full max-w-5xl items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
            <img
              className="mx-auto h-48 w-48 rounded-full object-cover md:h-64 md:w-64"
              src={YvoneCortesProfilePic}
              alt="Portrait of Yvone Cortes"
              width={256}
              height={256}
              loading="lazy"
            />

            <div className="flex flex-col gap-4">
              <h2
                id="hello-heading"
                className="text-center text-5xl"
              >
                Welcome to YC Visuals!
              </h2>
              <p>
                I am Yvone Cortes, a first-gen video editor looking to create an
                impact in my community, one edit at a time.
              </p>
              <p>
                My interest in film started when I watched for the first time
                the behind the scenes of Titanic. Watching people put together a
                world with so much detailed pushed me to also do the same.
              </p>
              <p>
                In high school I participated in my school&apos;s YouTube
                channel and created many short comedy films, showcasing in local
                film festivals.
              </p>
              <p>
                Today, I work at DigitalNEST under the BizzNEST branch,
                continuing my passion in creating a world for people to see
                while also adding an extra element; making an impact in my
                community.
              </p>
              <p>Follow me to see my journey!</p>
              <Link
                to="/about"
                className={`hidden group self-center rounded-full lg:self-start ${focusRing}`}
              >
                <span className={`${pillFillFromLeft} px-6 text-base`}>
                  Read my full story<span aria-hidden="true">&nbsp;→</span>
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- Edited for ---------- */}
        <section
          aria-labelledby="clients-heading"
          className="border-y border-line bg-white py-5"
        >
          <div className="mx-auto flex max-w-300 flex-col gap-3 px-5">
            <h2
              id="clients-heading"
              className="self-center shrink-0 font-sans text-sm font-bold tracking-[0.08em] text-ink uppercase md:text-base"
            >
              Edited for
            </h2>
            <div className="min-w-0 flex-1">
              <Marquee
                items={clients}
                label="Organizations Yvone has edited for"
                direction="left"
                renderItem={(client) =>
                  client.logo ? (
                    <img
                      src={client.logo}
                      alt={client.name}
                      width={client.width}
                      height={client.height}
                      decoding="async"
                      className={`w-auto ${client.stacked ? "h-14 md:h-20" : "h-9 md:h-12"}`}
                    />
                  ) : (
                    <span className="font-sans text-base font-semibold whitespace-nowrap text-ink-muted md:text-lg">
                      {client.name}
                    </span>
                  )
                }
              />
            </div>
          </div>
        </section>

        

        {/* ---------- Selected Work ---------- */}
        <SelectedWork />

        {/* ---------- What I Do ---------- */}
        <section
          aria-labelledby="services-heading"
          className="border-y border-line bg-white px-5 py-14 md:px-10 md:py-20"
        >
          <div className="mx-auto max-w-300">
            <h2
              id="services-heading"
              className="mb-10 text-center text-5xl md:text-6xl"
            >
              What I Do
            </h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ title, body, icon: Icon }) => (
                <li
                  key={title}
                  className="flex flex-col gap-3 rounded-2xl bg-paper p-6"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 place-items-center rounded-xl bg-[#eeeefa] text-brand"
                  >
                    <Icon className="h-5.5 w-5.5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-sans text-lg font-bold">{title}</h3>
                  <p className="font-sans text-[15px] leading-relaxed text-ink-muted">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
            {/* Toolkit: tools grouped by category (data in src/data/home.js) */}
            <div className="mt-14">
              <h3 className="mb-6 text-center font-sans text-xl font-bold">
                Toolkit
              </h3>
              {/* 2x2 on tablet and up, cards styled like the What I Do cards */}
              <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
                {toolkit.map(({ category, icon: Icon, tools }) => (
                  <li
                    key={category}
                    className="flex flex-col gap-4 rounded-2xl bg-paper p-6"
                  >
                    <h4 className="flex items-center gap-3 font-sans text-lg font-bold text-ink">
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eeeefa] text-brand"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      {category}
                    </h4>
                    {/* Plain tags (not pills with borders) so they don't look clickable */}
                    <ul className="flex flex-wrap gap-2">
                      {tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-md bg-white px-2.5 py-1 font-sans text-sm text-ink-muted"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- Testimonials ---------- */}
        <Testimonials />

        {/* ---------- Contact CTA ---------- */}
        <section
          aria-labelledby="cta-heading"
          className="bg-brand px-5 py-16 text-white md:px-10 md:py-20"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <h2 id="cta-heading" className="text-5xl leading-tight md:text-6xl">
              Have a story to tell?
            </h2>
            <p className="font-sans text-lg leading-relaxed text-white/90">
              Hiring for an editing role or need a video for your organization?
              Let&apos;s talk.
            </p>
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center rounded-full bg-white px-7 font-sans font-bold text-brand-hover transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get in touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
