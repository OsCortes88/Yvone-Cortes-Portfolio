import {
  Aperture,
  Clapperboard,
  Mic,
  Music,
  Scissors,
  Layers,
  Ticket,
} from "lucide-react";

/**
 * @typedef {Object} Genre
 * @property {string} id     URL-safe id, e.g. "music-videos". Used as `Project.genre`.
 * @property {string} label  Display name, e.g. "Music Videos".
 * @property {import("lucide-react").LucideIcon} [icon]  Any lucide-react icon (lucide.dev/icons). Falls back to a film icon.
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
  { id: "short-films", label: "Short Films", icon: Clapperboard },
  { id: "film-cuts", label: "Film Cuts", icon: Scissors },
  { id: "interviews", label: "Interviews", icon: Mic },
  { id: "event-recaps", label: "Event Recaps", icon: Ticket },
  { id: "music-videos", label: "Music Videos", icon: Music },
  { id: "non-narrative", label: "Non-Narrative", icon: Aperture },
  { id: "graphics", label: "Motion Graphics", icon: Layers }
];

/** @type {Project[]} */
export const projects = [
  // Short Films
  {slug: "when-you-hear-hoofbeats", title: "​When You Hear Hoofbeats", genre: "short-films", role: "Editor", year: 2024, blurb: "Logan, a 19-year-old college student, navigates unexpected news.\nAs my college capstone project, it was an honor to work with Jasmyn Ramirez, the writer and director of this thoughtful short film. Alongside a wonderful and supportive team, we created a story that captures the impact a disease has on anyone, whether old or young. \nPlease check out Jasmyn's YouTube Channel for more great content!", youtubeId: "wTbm5oE6i_Y", tags: ["Example Tag"], featured: true},
  {slug: "self-talk-short-film", title: "Self Talk - (Short Film)", genre: "short-films", role: "Editor", year: 2021, blurb: "​Being stuck in her set routine, Amber loses her purpose and sense of self. Feeling lost, she ends up in a conversation with her more positive self. Both have a deep conversation that guides Amber into finding the way out of her melancholic feeling.​", youtubeId: "KDKss_XFwFg", tags: ["Example Tag"]},
  {slug: "self-talk-trailer", title: "Self Talk - (Trailer)", genre: "short-films", role: "Editor", year: 2021, blurb: "​​This is a trailer for my short film, Self Talk", youtubeId: "arY3SOg9BfM", tags: ["Example Tag"]},
  
  // Film Cuts
  {slug: "bingo-night", title: "Bingo Night", genre: "film-cuts", role: "Editor", year: 2023, blurb: "Student cut of the short film Bingo Night (2014) by Jordan Liebowitz. This is not the full short film.​​", youtubeId: "7gTRXciq-Z4", tags: ["Example Tag"]},
  {slug: "vincent", title: "Vincent", genre: "film-cuts", role: "Editor", year: 2023, blurb: "​Student edit for some scenes from a film called Vincent. ​", youtubeId: "7O3qBOwVT7k", tags: ["Example Tag"]},
  {slug: "the-hold-up", title: "The Hold Up", genre: "film-cuts", role: "Editor", year: 2023, blurb: "​​​A short action film using footage from The Hold Up (1979). Student-made.", youtubeId: "PXKSoMCNXW4", tags: ["Example Tag"]},
  
  // Interviews
  {slug: "high-school-football-player-interview-tyler", title: "​High School Football Player Interview - Tyler", genre: "interviews", role: "Editor", year: 2023, blurb: "​Student edit of an interview. The interviewee, Tyler, is a high school football player diving into his experience on his school team.​​", youtubeId: "_Zq7q0y7CkY", tags: ["Example Tag"]},
  {slug: "a-beautiful-day-in-the-neighborhood-with-noah-harpster", title: "A Beautiful Day in the Neighborhood with Noah Harpster", genre: "interviews", role: "Editor", year: 2023, blurb: "​​An interview with Noah Harpster, an actor, writer, producer, and director. We talk about the film of A Beautiful Day in the Neighborhood (2019), where he was one of the writers.", youtubeId: "fDdrOMPeMlQ", tags: ["Example Tag"]},

  
  // Event Recaps
  {slug: "pacific-valley-bank", title: "Pacific Valley Bank", genre: "event-recaps", role: "Editor", year: 2026, blurb: "​Captured and edited the ribbon cutting for the Pacific Valley Bank.​", youtubeId: "SrFN8F38oaw", tags: ["Example Tag"]},
  {slug: "diamond-financial-group", title: "Diamond Financial Group", genre: "event-recaps", role: "Editor", year: 2026, blurb: "​I filmed and edited a quick recap of the highlights for the Salinas Diamond Financial Group ribbon-cutting.​", youtubeId: "kNH_M_xFzII", tags: ["Example Tag"]},
  {slug: "hampton-inn-&-suites", title: "Hampton Inn & Suites", genre: "event-recaps", role: "Editor", year: 2026, blurb: "​A recap event for the ribbon-cutting of the Hampton Inn & Suites by Hilton Salinas. I captured and edited highlights of the events, including the food and speakers. Congratulations Hampton!​", youtubeId: "vLId1cBaRxg", tags: ["Example Tag"]},

  
  // Music Videos
  {slug: "bo-burnham-goodbye", title: "Bo Burnham - Goodbye", genre: "music-videos", role: "Editor", year: 2023, blurb: "​Music video of Bo Burnham's song Goodbye. Clips used from the documentary Koyaanisqatsi (1982). ", youtubeId: "bWYpOacWDCk", tags: ["Example Tag"], featured: true},
  {slug: "october-alessia-cara", title: "October - Alessia Cara", genre: "music-videos", role: "Editor", year: 2023, blurb: "​A music video for Alessia Cara song, October. All the footage was captured and edited by Yvone.​", youtubeId: "pPa_CF7Q6_w", tags: ["Example Tag"]},
  
  // Non-Narrative
  {slug: "nest-mug", title: "Nest Mug", genre: "non-narrative", role: "Editor", year: 2026, blurb: "We present to you, the NEST Mug! This is a fictional ad for the DigitalNEST mug.", youtubeId: "PNnwrXcaEE8", tags: ["Example Tag"], featured: true},
  {slug: "while-standing", title: "​While Standing", genre: "non-narrative", role: "Editor", year: 2022, blurb: "​A non-narrative film made with stock footage found on Pexels. ​​", youtubeId: "vpZ_pw4yFXI", tags: ["Example Tag"]},
  {slug: "warrior-on-the-run", title: "​Warrior on the Run", genre: "non-narrative", role: "Editor", year: 2022, blurb: "​n inspiration book: a possible film/ TV show with a collection of images.\n​Logline:\n\"When an apocalyptic warrior girl snaps to our reality, it is up to a middle-aged lonely lumberjack to confront the authorities from the present and future that are hunting her.\”​", youtubeId: "f98G8l779Y0", tags: ["Example Tag"]},
  {slug: "the-possibilities-radio-show", title: "The Possibilities Radio Show", genre: "non-narrative", role: "Editor", year: 2022, blurb: "​​​A radio show that was created for an Audio Production class. This is a fictional show with a show and an advertisement.", youtubeId: "E02GZcwC7UU", tags: ["Example Tag"]},

  // Graphics
  {slug: "food-animation", title: "​Food Animation", genre: "graphics", role: "Editor", year: 2022, blurb: "A quick animation about food. The main focus of creating this video was to learn how to transition from one image to the next in a creative way.​​", youtubeId: "gYDbrRKWG4w", tags: ["Example Tag"]},
  {slug: "word-animation", title: "​Word Animation", genre: "graphics", role: "Editor", year: 2022, blurb: "​A short animation of words.​​", youtubeId: "AbvnRyPzYfE", tags: ["Example Tag"]},
  {slug: "sweet-treats", title: "​Sweet Treats", genre: "graphics", role: "Editor", year: 2022, blurb: "​A motion graphics logo of a fictional company. All the images where animated with Microsoft Surface Paint 3D and edited in Adobe After Effects.​​", youtubeId: "101ct0paqlw", tags: ["Example Tag"]},
  {slug: "happiness-through-a-door", title: "​Happiness Through a Door by ​John Barrymore", genre: "graphics", role: "Editor", year: 2022, blurb: "​This is an animation of a quote from John Barrymore. Used After Effects to create the animation.​", youtubeId: "9muTP_aFIYQ", tags: ["Example Tag"]},
];
