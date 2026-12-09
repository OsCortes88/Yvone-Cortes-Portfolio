import { useEffect, useRef, useState } from "react";
import { preconnect } from "react-dom";
import { focusRing } from "../utils/projectHelpers";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";
const ytThumb = (id, quality) => `https://i.ytimg.com/vi/${id}/${quality}.jpg`;

/**
 * @param {Object} props
 * @param {string} props.youtubeId 
 * @param {string} props.title      
 * @param {string} [props.thumbnail] 
 */

export default function VideoPlayer({ youtubeId, title, thumbnail }) {
  const [playing, setPlaying] = useState(false);
  const [src, setSrc] = useState(thumbnail ?? ytThumb(youtubeId, "maxresdefault"));
  const iframeRef = useRef(null);

  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  // React 19: open the connection to YouTube while the pointer heads to the button.
  const warmUp = () => preconnect(PLAYER_ORIGIN);

  // maxresdefault doesn't exist for every video. YouTube then sends a 120px
  // gray placeholder instead of an error, so check the real width and fall back.
  const handleLoad = (e) => {
    if (!thumbnail && e.currentTarget.naturalWidth <= 120) {
      setSrc(ytThumb(youtubeId, "hqdefault"));
    }
  };

  if (playing) {
    return (
      <iframe
        ref={iframeRef}
        src={`${PLAYER_ORIGIN}/embed/${youtubeId}?autoplay=1&rel=0`}
        title={`${title} (video)`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block size-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      onPointerEnter={warmUp}
      onFocus={warmUp}
      className={`group relative block size-full cursor-pointer outline-none ${focusRing}`}
    >
      <img
        src={src}
        alt=""
        width={1280}
        height={720}
        fetchPriority="high"
        onLoad={handleLoad}
        className="absolute inset-0 size-full object-cover"
      />
      <span className="absolute inset-0 grid place-items-center">
        <svg
          viewBox="0 0 72 72"
          aria-hidden="true"
          className="h-14 w-14 drop-shadow-sm transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none md:h-18 md:w-18"
        >
          <circle cx="36" cy="36" r="34" className="fill-brand" />
          <path d="M29 24 L50 36 L29 48 Z" className="fill-paper" />
        </svg>
      </span>
      <span className="sr-only">Play video: {title}</span>
    </button>
  );
}
