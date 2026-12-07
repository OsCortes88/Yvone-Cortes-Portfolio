export default function Footer() {
  return (
    <footer className="p-10 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col sm:flex-row gap-10">
          {/* Socials */}
          <div className="flex flex-col gap-4 items-center">
            <div className="flex gap-5">
              <a
                href="https://www.youtube.com/@YourCinematicVisuals"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-115"
              >
                <img src={`${import.meta.env.BASE_URL}icons/youtube.svg`} alt="YouTube" className="w-12" />
              </a>
              <a
                href="https://www.linkedin.com/in/yvone-cortes/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-115"
              >
                <img src={`${import.meta.env.BASE_URL}icons/linkedin.svg`} alt="LinkedIn" className="w-12" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
