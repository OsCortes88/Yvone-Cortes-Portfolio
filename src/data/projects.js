// Project data for the Projects page (and the Project detail page later).
// TODO: fill these in once Yvone sends the content.

/**
 * @typedef {Object} Genre
 * @property {string} id     URL-safe id, e.g. "music-videos". Used as `Project.genre`.
 * @property {string} label  Display name, e.g. "Music Videos".
 */

/**
 * @typedef {Object} Project
 * @property {string}   slug        URL-safe id, used for /projects/:slug (detail page).
 * @property {string}   title       e.g. "Senior Capstone Short Film"
 * @property {string}   genre       Must match a `Genre.id` above.
 * @property {string}   role        e.g. "Editor"
 * @property {number}   [year]      e.g. 2024. Leave out if unknown.
 * @property {string}   blurb       One-line hook shown on cards.
 * @property {string}   [youtubeId] e.g. "wTbm5oE6i_Y". Used for the thumbnail and the embed.
 * @property {string}   [thumbnail] Custom thumbnail URL. Overrides the YouTube thumbnail.
 * @property {string}   [badge]     Optional highlight, e.g. "Award winner".
 * @property {string[]} [tags]      Optional chips, e.g. ["CSUMB Capstone"].
 * @property {boolean}  [featured]  true = shown in the Featured section.
 *                                  The first featured project gets the large card.
 */

/** @type {Genre[]} Order here = order of the dropdowns on the page. */
export const genres = [
  { id: "short-films", label: "Short Films" },
  { id: "film-cuts", label: "Film Cuts" },
  { id: "interviews", label: "Interviews" },
  { id: "event-recaps", label: "Event Recaps" },
  { id: "music-videos", label: "Music Videos" },
  { id: "non-narrative", label: "Non-Narrative" },
  { id: "graphics", label: "Graphics" }
];

/** @type {Project[]} */
export const projects = [
];
