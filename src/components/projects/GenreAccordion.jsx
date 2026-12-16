import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import GenreDropdown from "./GenreDropdown";
import Reveal from "../Reveal";

/**
 * Owns which genre is open. Only one at a time (Yvone's call).
 * The open genre lives in the URL (/projects?genre=short-films), so the
 * detail page breadcrumb can link straight to it, genre links can be shared,
 * and Back from a project returns with the same genre open.
 */
export default function GenreAccordion({ genres, projectsByGenre }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const openId = searchParams.get("genre");

  // replace: toggling shouldn't add history entries, or Back would replay
  // every open/close one by one.
  const toggle = (id) =>
    setSearchParams(openId === id ? {} : { genre: id }, { replace: true });

  // Arriving with ?genre=…: scroll that dropdown into view, once. A ref keeps
  // the first value, so later clicks don't make the page jump.
  const initialGenre = useRef(openId);
  useEffect(() => {
    if (!initialGenre.current) return;
    document
      .getElementById(`genre-${initialGenre.current}-button`)
      ?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <div>
      {genres.map((genre, i) => (
        <Reveal delay={(i % genres.length) * 50}>
          <GenreDropdown
            key={genre.id}
            genre={genre}
            projects={projectsByGenre[genre.id] ?? []}
            isOpen={openId === genre.id}
            onToggle={() => toggle(genre.id)}
          />
        </Reveal>
      ))}
      <div className="border-t border-line" />
    </div>
  );
}
