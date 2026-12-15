// Filmography timeline on the About page, newest first.
// Copied from Yvone's filmography graphic (src/assets/filmography.png).
//
// `role` short credit shown in the list (taken from the descriptions).
// `end`  only for a range of years, e.g. 2016–2020.
// `slug` optional: links the title to that project's page (see projects.js).
//
// TODO: confirm the light wording/grammar cleanups and the roles with Yvone.

/** @type {{ title: string, role: string, start: number, end?: number, description: string, slug?: string }[]} */
export const filmography = [
  {
    title: "When You Hear Hoofbeats",
    role: "Editor & DIT",
    start: 2024,
    description:
      "Collaborated on and edited my senior capstone project. Took the role of digital imaging technician (DIT) and on-set editor, and directed the post-production team.",
  },
  {
    title: "Cloud My Mind",
    role: "Main Editor",
    start: 2023,
    description: "Took the role of main editor for a senior capstone.",
  },
  {
    title: "While Standing",
    role: "Editor",
    start: 2022,
    description: "Edited a non-narrative film using stock footage found on Pexels.",
  },
  {
    title: "Ag. Tech Summit",
    role: "Camera Operator & Editor",
    start: 2022,
    description:
      "Operated camera and edited the summit event hosted by Hartnell College.",
  },
  {
    title: "The Possibilities Radio Show",
    role: "Writer, Producer & Editor",
    start: 2022,
    description: "Wrote, produced and edited a radio show.",
  },
  {
    title: "Self Talk (Short Film)",
    role: "Creator",
    start: 2022,
    description: "Created a short film about overcoming depression.",
  },
  {
    title: "High School Videos",
    role: "Producer & Editor",
    start: 2016,
    end: 2020,
    description:
      "Produced and edited the weekly news for the school's YouTube channel.",
  },
];
