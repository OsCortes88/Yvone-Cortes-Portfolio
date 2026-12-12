import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import PageMeta from "../components/PageMeta";
import { pageMeta } from "../data/pageMeta";
import Testimonials from "../components/Testimonials";
import VideoPlayer from "../components/VideoPlayer";
import YvoneCortesProfilePic from "../assets/profilePics//yvone-cortes-pic.png";

export default function Home() {
  return (
    <>
      {/* No title: the home page tab is just "Yvone Cortes" */}
      <PageMeta {...pageMeta.home} />
      <header
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}banner.webp)`,
        }}
        className="flex items-center justify-center bg-cover bg-center min-h-[35vh] w-full"
      >
        <div className="flex flex-col p-5 mx-10 max-w-2xl rounded-2xl">
          <div className="flex flex-col items-center justify-center text-white">
            <h1 className="text-center">Yvone Cortes</h1>
            <p className="shadow-into-light text-2xl text-center">
              Video Editor | Mentor | Content Creator
            </p>
          </div>
        </div>
      </header>
      <main className="flex flex-col items-center justify-center">
        <section
          id="introduction"
          className="w-full py-12 px-4 sm:px-6 md:p-12 bg-gray-100"
        >
          <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 lg:gap-12 items-center">
            <div className="flex items-center justify-center">
              <img
                className="object-cover rounded-full w-48 h-48 md:w-64 md:h-64"
                src={YvoneCortesProfilePic}
                alt="Yvone Cortes"
              />
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-center text-5xl">Hello!</h2>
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
            </div>
          </div>
        </section>

        <section id="myWork" className="flex flex-col py-8 md:p-8 gap-5 w-full">
          <h2 className="text-center text-5xl">My Work</h2>
          <div
            hidden
            className="flex flex-col md:flex-row justify-evenly items-center gap-4 md:gap-0"
          >
            <Link
              to="/projects"
              target="_blank"
              rel="noopener noreferrer"
              className="shadow-into-light inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold bg-[#46466a] hover:bg-[#737dce] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Projects
            </Link>
            <Link
              to="/filmography"
              target="_blank"
              rel="noopener noreferrer"
              className="shadow-into-light inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold bg-[#46466a] hover:bg-[#737dce] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Filmography
            </Link>
            <Link
              to="/about"
              target="_blank"
              rel="noopener noreferrer"
              className="shadow-into-light inline-flex items-center gap-2 px-6 py-3 rounded-lg text-white font-semibold bg-[#46466a] hover:bg-[#737dce] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              About
            </Link>
          </div>
          <div className="flex w-full items-center justify-center p-4">
            <div className="aspect-video w-full overflow-hidden rounded-3xl shadow-lg md:w-3/4 lg:w-1/2">
              <VideoPlayer
                youtubeId="umA-x2U8Fp0"
                title="Reel Demo 2025 Yvone Cortes"
              />
            </div>
          </div>
        </section>

        <section
          id="testimonials"
          className="w-full py-12 px-4 sm:px-6 md:p-12 bg-gray-100"
        >
          <Testimonials />
        </section>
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
