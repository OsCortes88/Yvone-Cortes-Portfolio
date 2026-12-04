import { useState } from "react";
import GenreDropdown from "./GenreDropdown";

/** Owns which genre is open. Only one at a time (Yvone's call). */
export default function GenreAccordion({ genres, projectsByGenre }) {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <div>
      {genres.map((genre, i) => (
        <GenreDropdown
          key={genre.id}
          genre={genre}
          number={i + 1}
          projects={projectsByGenre[genre.id] ?? []}
          isOpen={openId === genre.id}
          onToggle={() => toggle(genre.id)}
        />
      ))}
      <div className="border-t border-line" />
    </div>
  );
}
