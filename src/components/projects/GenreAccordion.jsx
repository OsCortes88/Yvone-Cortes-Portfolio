import { useState } from "react";
import GenreDropdown from "./GenreDropdown";

/** Owns which genre is open. Only one at a time (Yvone's call). */
export default function GenreAccordion({ genres, projectsByGenre }) {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((current) => (current === id ? null : id));

  return (
    <div>
      {genres.map((genre) => (
        <GenreDropdown
          key={genre.id}
          genre={genre}
          projects={projectsByGenre[genre.id] ?? []}
          isOpen={openId === genre.id}
          onToggle={() => toggle(genre.id)}
        />
      ))}
      <div className="border-t border-line" />
    </div>
  );
}
