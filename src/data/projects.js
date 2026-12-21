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
 * @property {import("lucide-react").LucideIcon} [icon]
 *           Any lucide-react icon (lucide.dev/icons). Falls back to a film icon.
 */

/**
 * @typedef {Object} Project
 * @property {string}   slug        URL-safe id, used for /projects/:slug (detail page).
 * @property {string}   title       e.g. "Senior Capstone Short Film"
 * @property {string}   genre       Must match a `Genre.id` above.
 * @property {string[]} role        e.g. ["Lead Editor", "Colorist"]. First one shows on cards.
 * @property {number}   [year]      e.g. 2024. Leave out if unknown.
 * @property {string}   blurb       One-line hook shown on cards.
 * @property {string}   [youtubeId] e.g. "wTbm5oE6i_Y". Used for the thumbnail and the embed.
 * @property {string}   [thumbnail] Custom thumbnail URL. Overrides the YouTube thumbnail.
 * @property {string}   [badge]     Optional highlight, e.g. "Award winner".
 * @property {string[]} [tags]      Optional chips, e.g. ["CSUMB Capstone"].
 * @property {number|boolean} [featured]  Rank in the Featured section:
 *                                  1 = main (large) spot, 2, 3… = side cards.
 *                                  `true` still works and goes after the ranked ones.
 *
 * Detail page (/projects/:slug). Everything below is optional: leave a field
 * out and its part of the page doesn't render.
 * @property {string}   [summary]     Text under the title. Falls back to `blurb`.
 * @property {string}   [runtime]     e.g. "12:40"
 * @property {string[]} [tools]       e.g. ["Premiere Pro", "DaVinci Resolve"]
 * @property {string[]} [skills]      Chips in the sidebar.
 * @property {CreditGroup[]} [credits] Leave out for solo projects (no Team column).
 * @property {string}   [objective]   A blank line starts a new paragraph.
 * @property {MarkSection[]} [myMark]
 * @property {{ src: string, alt: string }[]} [markImages]
 * @property {string}   [results]     A blank line starts a new paragraph.
 * @property {Award[]}  [awards]
 * @property {number}   [nominations] Total nominations, shown under the awards count.
 */

/**
 * @typedef {Object} CreditGroup
 * @property {string} role  e.g. "Director", "Cast"
 * @property {{ colaborator: string, character?: string }[]} colaborators
 *           `colaborator` = key in `colaborators` (src/data/colaborators.js). `character` is for cast.
 */

/**
 * @typedef {Object} MarkSection
 * @property {string} [heading]  Leave out for plain text.
 * @property {string} body       A blank line starts a new paragraph.
 */

/**
 * @typedef {Object} Award
 * @property {string} name     e.g. "Best Editing"
 * @property {string} [event]  e.g. "CSUMB Film Showcase"
 * @property {number} [year]
 */

/** @type {Genre[]} Order here = order of the dropdowns on the page. */
export const genres = [
  { id: "short-films", label: "Short Films", icon: Clapperboard },
  { id: "film-cuts", label: "Film Cuts", icon: Scissors },
  { id: "interviews", label: "Interviews", icon: Mic },
  { id: "event-recaps", label: "Event Recaps", icon: Ticket },
  { id: "music-videos", label: "Music Videos", icon: Music },
  { id: "non-narrative", label: "Non-Narrative", icon: Aperture },
  { id: "motion-graphics", label: "Motion Graphics", icon: Layers },
];

/** @type {Project[]} */
export const projects = [
  {
    slug: "when-you-hear-hoofbeats",
    title: "​When You Hear Hoofbeats",
    genre: "short-films",
    role: ["Lead Video Editor"],
    year: 2024,
    blurb:
      "Logan, a 19-year-old college student, navigates unexpected news. As my college capstone project, it was an honor to work with Jasmyn Ramirez, the writer and director of this thoughtful short film. Alongside a wonderful and supportive team, we created a story that captures the impact a disease has on anyone, whether old or young.  Please check out Jasmyn's YouTube Channel for more great content!",
    youtubeId: "wTbm5oE6i_Y",
    featured: 1,
    // --- detail page (example content, replace with Yvone's) ---
    summary:
      "My senior capstone was not just a school project, but it serves as a spotlight. It brings awareness to the story of millions of people who are diagnosed with critical illnesses. This short film brings light to the personal journey that my collaborator, Jasmyn Ramirez, went through when she fought against retroperitoneal paraganglioma.",
    runtime: "7:38",
    tools: ["Adobe Premiere Pro"],
    skills: [
      "Narrative pacing",
      "Color grading",
      "Sound design",
      "Collaboration",
    ],
    credits: [
      {
        role: "Writer / Director",
        colaborators: [{ colaborator: "jasmyn-ramirez" }],
      },
      {
        role: "Assistant Director",
        colaborators: [{ colaborator: "kameron-woods" }],
      },
      {
        role: "Associate Producer / PA",
        colaborators: [{ colaborator: "lianna-wainwright" }],
      },
      {
        role: "Director of Photography",
        colaborators: [{ colaborator: "angel-g-manriquez" }],
      },
      {
        role: "1st Assistant Camera",
        colaborators: [{ colaborator: "hunter-mccoy" }],
      },
      {
        role: "2nd Assistant Camera",
        colaborators: [{ colaborator: "spencer-garcia" }],
      },
      {
        role: "1st Unit Gaffer",
        colaborators: [{ colaborator: "micah-stamps" }],
      },
      {
        role: "2nd Unit Gaffer",
        colaborators: [{ colaborator: "juan-dominguez" }],
      },
      {
        role: "1st Unit Key Grip",
        colaborators: [{ colaborator: "victor-gonzalez" }],
      },
      {
        role: "2nd Unit Key Grip",
        colaborators: [{ colaborator: "armando-ramirez" }],
      },
      { role: "Grip", colaborators: [{ colaborator: "david-fernandes" }] },
      {
        role: "Sound Recordist",
        colaborators: [{ colaborator: "nora-monsen-utsi" }],
      },
      {
        role: "Boom Operator",
        colaborators: [{ colaborator: "judit-elena-ostern-lien" }],
      },
      {
        role: "Set Designer",
        colaborators: [{ colaborator: "andrew-ylanan" }],
      },
      { role: "Editor", colaborators: [{ colaborator: "yvone-cortes" }] },
      {
        role: "Sound Design / Composer",
        colaborators: [{ colaborator: "henrik-remoy" }],
      },
      { role: "Colorist", colaborators: [{ colaborator: "aidan-stanford" }] },
      {
        role: "Credits Designer",
        colaborators: [{ colaborator: "maribel-romo" }],
      },
      {
        role: "Cast",
        colaborators: [
          { colaborator: "colin-munsell", character: "Logan" },
          { colaborator: "austin-king", character: "Doctor" },
        ],
      },
    ],
    objective: `Bring awareness to the story of millions of people who are diagnosed with critical illnesses, and remind them that not all diagnoses can end badly.`,
    myMark: [
      {
        body: `I served as the main video editor in post and on set. Worked along with the post-production team to make sure we were meeting deadlines. Kept clear communication with director, Jasmyn Ramirez, and made sure the team was capturing her vision.
        
        Outside of the video editor role, I supported throughout the pre-production phase. Reviewed the script, did some location scouting, searched for props, and assisted during the casting. I was also the on-set editor and Digital Imaging Technician (DIT). When needed, I stepped in as a 2nd AC. `,
      },
    ],
    results: `Created an 8-minute-long film, with match cuts that seem seamless. How far has this film gone? 
    
    Has been an award winner at 5 festivals and a film festival selection 14 times! `,
    awards: [
      { name: "Grand Prize", event: "Beacon Film Festival", year: 2024 },
      {
        name: "Audience Award",
        event: "Best Mexico Day Film, Poppy Jasper International Film Festival",
        year: 2024,
      },
      {
        name: "Best College Film",
        event: "NORCAL, Poppy Jasper International Film Festival",
        year: 2024,
      },
      {
        name: "Best Drama Film",
        event: "Monterey County Arts Expo",
        year: 2024,
      },
      { name: "Best Student Film", event: "LA Sun Film Festival", year: 2024 },
    ],
    nominations: 3,
  },
  {
    slug: "self-talk",
    title: "Self Talk - (Short Film)",
    youtubeId: "KDKss_XFwFg",
    role: ["Writer", "Director", "Lead Video Editor"],
    genre: "short-films",
    year: 2021,
    runtime: "14:44",
    tools: ["Adobe Premiere Pro"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​Being stuck in her set routine, Amber loses her purpose and sense of self. Feeling lost, she ends up in a conversation with her more positive self. Both have a deep conversation that guides Amber into finding the way out of her melancholic feeling.​",
    summary:
      "Being stuck in her set routine, Amber loses her purpose and sense of self. Feeling lost, she ends up in a conversation with her more positive self. Both have a deep conversation that guides Amber into finding the way out of her melancholic feeling.​",
    objective:
      "A reminder that even when it feels like we haven’t been successful, we have still accomplished things.",
    myMark: [
      {
        body: `Starred in this narrative film that time and time again, I find myself in a situation where I feel like I haven’t accomplished anything. This film was inspired by that feeling but overcoming it by seeing my life in a different perspective, a more optimistic perspective. I edited in Premiere and learned how to edit two versions of myself in one frame. I also created a trailer for this film.`,
      },
    ],
    results: `A 15-minute-long film that was showcased for a filmmaking class.`,
  },

  // Film Cuts
  {
    slug: "bingo-night",
    title: "Bingo Night",
    youtubeId: "7gTRXciq-Z4",
    role: ["Lead Video Editor"],
    genre: "film-cuts",
    year: 2023,
    runtime: "6:37",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "Student cut of the short film Bingo Night (2014) by Jordan Liebowitz. This is not the full short film.​​",
    summary:
      "Using the original footage from the short film Bingo Night (2014) by Jordan Liebowitz, I created my own version. ​​",
    objective:
      "Capture the first half of the story in a different way than the original by Jordan Liebowitz.",
    myMark: [
      {
        body: `I used this to practice my editing skills, specifically my rything/ pace. Using Premiere, I put together a cut that felt right to me. I added personality to the film through an emotionally driven cut layered with music.
        
        Once the final cut was created, I passed the timeline over to DaVinci Resolve to color grade it to my vision. I saw this film as having a warm yet vibrant feel. In certain scenes, you can see more of the warm tones, while in others you see the more vibrant side, especially comedy-driven scenes.`,
      },
    ],
    results: `A 7-minute cut with humorous moments, still capturing what the story is despite only capturing half the film.`,
  },
  {
    slug: "vincent",
    title: "Vincent",
    youtubeId: "7O3qBOwVT7k",
    role: ["Lead Video Editor"],
    genre: "film-cuts",
    year: 2023,
    runtime: "7:03",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb: "​Student edit for some scenes from a film called Vincent. ​",
    summary:
      "Using the raw footage of the short film, Vincent (2016), I created my own slowed-down version.",
    objective:
      "Make my own, emotional motion cut of the first half of the short film, Vincent (2016)",
    myMark: [
      {
        body: `Using the raw footage, I crafted my own version of some of the first few scenes from the short film, Vincent (2016). This is my first slow cut, where I let the emotional side take over instead of rushing the story. 
        
        I edited the scenes in Premiere Pro and later color graded in DaVinci Resolve. When color grading I leaned more toward the serious tone.`,
      },
    ],
    results: `An 8-minute-long clip with minimal music, letting the silence lead the scenes. This allowed the emotional aspect of the clip to truly settle in. Just as when a loved one passes away, there is only silence.`,
  },
  {
    slug: "the-hold-up",
    title: "The Hold Up",
    youtubeId: "PXKSoMCNXW4",
    role: ["Lead Video Editor"],
    genre: "film-cuts",
    year: 2023,
    runtime: "3:44",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​​​A short action film using footage from The Hold Up (1979). Student-made.",
    summary: "Created my own version of the short film The Hold Up (1979)​​",
    objective: "Edit a high-tension, action-driven film clip.",
    myMark: [
      {
        body: `Since this short film is about a bank heist, I wanted to keep it fast-paced, highlighting the suspense of whether or not the group would be successful. This was a challenge I faced as the raw footage and acting were very slow. `,
      },
    ],
    results: `After going back and forth with different drafts, I created a 4-minute cut that is suspenseful with a plot twist.`,
  },

  // Interviews
  {
    slug: "high-school-football-player-interview-tyler",
    title: "​High School Football Player Interview - Tyler",
    youtubeId: "_Zq7q0y7CkY",
    role: ["Lead Video Editor"],
    genre: "interviews",
    year: 2023,
    runtime: "4:18",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​Student edit of an interview. The interviewee, Tyler, is a high school football player diving into his experience on his school team.​​",
    summary:
      "What are the traditions of high school football teams at other schools?​​",
    objective: "Capture the story of an interview, using only B-roll. ",
    myMark: [
      {
        body: `Gathered together all B-roll clips and organized them in a way that went with the flow of the interview with Tyler. I wanted to highlight who Tyler is and the traditions related to his school’s football team. For color, I wanted to make it as close to the look as it is in real life.`,
      },
    ],
    results: `A professional-looking interview with B-roll.`,
  },
  {
    slug: "a-beautiful-day-in-the-neighborhood-with-noah-harpster",
    title: "A Beautiful Day in the Neighborhood with Noah Harpster",
    youtubeId: "fDdrOMPeMlQ",
    role: ["Lead Video Editor"],
    genre: "interviews",
    year: 2020,
    runtime: "5:00",
    tools: ["WeVideo"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​​An interview with Noah Harpster, an actor, writer, producer, and director. We talk about the film of A Beautiful Day in the Neighborhood (2019), where he was one of the writers.",
    summary:
      "I had the honor of chatting with Noah Harpster, one of the screenplay writers for the film A Beautiful Day in the Neighborhood. ",
    objective: "Gain more insight into what it takes to make a big film.",
    myMark: [
      {
        body: `Through a connection, I was able to interview Noah Harpster and get insight on how movies get made. I asked about the process of taking a story and crafting it in a way that makes a strong message to the viewers`,
      },
    ],
    results: `A 5-minute video that won 2nd place in a local film festival under the Documentary category.`,
  },

  // Event Recaps
  {
    slug: "hampton-inn-&-suites",
    title: "Hampton Inn & Suites",
    youtubeId: "vLId1cBaRxg",
    role: ["Cinematographer", "Lead Video Editor"],
    genre: "event-recaps",
    year: 2026,
    runtime: "1:00",
    tools: ["DaVinci Resolve", "Canva"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​A recap event for the ribbon-cutting of the Hampton Inn & Suites by Hilton Salinas. I captured and edited highlights of the events, including the food and speakers. Congratulations Hampton!​",
    summary:
      "With the new look of the hotel, the Salinas Valley Chamber of Commerce celebrated this accomplishment with a ribbon cutting.",
    objective:
      "Showcase the remodel of the Salinas Hampton Inn & Suites under new leadership.",
    myMark: [
      {
        body: `I filmed using my Canon M50 Mark II and edited on DaVinci Resolve. I also used Canva to create the graphics and aligned the overall video look to match the branding of the Salinas Valley Chamber of Commerce.`,
      },
    ],
    results: `A short video not only recapping the event and ribbon cutting, but also a quick tour around the renovated hotel. We had Michal Graves, Colleen Bailey, and the Salinas Mayor Dennis Donohue as speakers.`,
  },
  {
    slug: "diamond-financial-group",
    title: "Diamond Financial Group",
    youtubeId: "kNH_M_xFzII",
    role: ["Cinematographer", "Lead Video Editor"],
    genre: "event-recaps",
    year: 2026,
    runtime: "0:46",
    tools: ["DaVinci Resolve", "Canva"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​I filmed and edited a quick recap of the highlights for the Salinas Diamond Financial Group ribbon-cutting.​",
    summary:
      "The grand opening of Diamond Financial Group was celebrated with a ribbon cutting.",
    objective:
      "Highlight the grand opening of the Diamond Financial Group in Salinas.",
    myMark: [
      {
        body: `Filmed and edited, incorporating feedback from supervisors. I also had the overall look of the video match the Salinas Valley Chamber of Commerce branding.`,
      },
    ],
    results: `A short video recapping the event and a stroll around the new place. We had speakers such as Francisco Gonzalez, Yuri Anderson, and the Salinas Mayor Dennis Donohue.`,
  },
  {
    slug: "pacific-valley-bank",
    title: "Pacific Valley Bank",
    youtubeId: "SrFN8F38oaw",
    role: ["Cinematographer", "Lead Video Editor"],
    genre: "event-recaps",
    year: 2026,
    runtime: "0:53",
    tools: ["DaVinci Resolve", "Canva"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​Captured and edited the ribbon cutting for the Pacific Valley Bank.​",
    summary:
      "With the new relocation of the bank, the Salinas Pacific Valley Bank celebrated the Salinas Chamber of Commerce with a ribbon cutting.",
    objective:
      "Give the proper spotlight to the new location of the bank on Main Street.",
    myMark: [
      {
        body: `Captured and edited my own footage of the event. I aligned the video look to match the branding of the Salinas Valley Chamber of Commerce. `,
      },
    ],
    results: `A short video that recaps what the event had, with speakers such as Rowena Killens, Ralph Porras, and the Salinas Mayor Dennis Donohue.`,
  },

  // Music Videos
  {
    slug: "bo-burnham-goodbye",
    title: "Bo Burnham - Goodbye",
    genre: "music-videos",
    role: ["Lead Video Editor"],
    year: 2023,
    blurb:
      "​Music video of Bo Burnham's song Goodbye. Clips used from the documentary Koyaanisqatsi (1982). ",
    youtubeId: "bWYpOacWDCk",
    featured: 3,
    summary:
      "After watching the documentary Koyaanisqatsi (1982), I envisioned the clips working with the Bo Burnham song, Goodbye.",
    runtime: "4:22",
    tools: ["Adobe Premiere Pro"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    objective: `Make a music video that showcases how the world is slowly spiraling due to lack of attention to Mother Nature.`,
    myMark: [
      {
        body: `I spent a week taking notes for each scene and picking the ones that best fit the song. I matched the scenes with the lyrics and created a rhythm that not only went along with the song, but also picked up the momentum when the audience would realize what this video is about. `,
      },
    ],
    results: `A music video that not only highlights the work of Bo Burnham and the documentary Koyaanisqatsi, but brings awareness to the state of the world, specifically how we are taking care of our world.`,
  },
  {
    slug: "october-alessia-cara",
    title: "October - Alessia Cara",
    youtubeId: "pPa_CF7Q6_w",
    role: ["Cinematographer", "Lead Video Editor"],
    genre: "music-videos",
    year: 2020,
    runtime: "3:54",
    tools: ["WeVideo"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​A music video for Alessia Cara song, October. All the footage was captured and edited by Yvone.​",
    summary:
      "I would listen to this song on repeat during my art class in high school. And then it hit me: why not make a music video? ",
    objective: "Capture my senior year of high school in one song.",
    myMark: [
      {
        body: `I recorded football games, field trips, Homecoming, a parade, the ocean, and the 100th anniversary of my school. After gathering all that footage together, I edited it and created this music video, using WeVideo.`,
      },
    ],
    results: `A music video that won 3rd place in my local Film Festival. `,
    awards: [
      { name: "3rd Place", event: "Salinas Valley Film Festival", year: 2020 },
    ],
  },

  // Non-Narrative
  {
    slug: "nest-mug",
    title: "Nest Mug",
    genre: "non-narrative",
    role: ["Video Editor", "Actress", "Cinematographer"],
    year: 2026,
    blurb:
      "We present to you, the NEST Mug! This is a fictional ad for the DigitalNEST mug.",
    youtubeId: "PNnwrXcaEE8",
    featured: 2,
    summary:
      "Created this fictional ad for the Digital NEST Mug. After taking a long break from creating videos, this served as a project to get back into what I love doing.",
    runtime: "1:01",
    tools: ["Adobe Premiere Pro", "Canva"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    credits: [
      {
        role: "Directors",
        colaborators: [
          { colaborator: "viviana-fausto" },
          { colaborator: "noemi-becerra" },
        ],
      },
      {
        role: "Cinematography",
        colaborators: [
          { colaborator: "viviana-fausto" },
          { colaborator: "noemi-becerra" },
          { colaborator: "john-mcdonough" },
        ],
      },
      {
        role: "Voice Actor",
        colaborators: [{ colaborator: "john-mcdonough" }],
      },
      {
        role: "Actors",
        colaborators: [
          { colaborator: "viviana-fausto" },
          { colaborator: "noemi-becerra" },
        ],
      },
    ],
    objective: `Create an ad for the Digital NEST Mug to sell (fictional).`,
    myMark: [
      {
        body: `While serving as the main character, I also taught my teammates how to set up a shot and take into consideration natural lighting and camera composition. In post, I served as the main video editor and incorporated the team’s feedback. I used Premiere Pro for editing and color grading, Canva to design my graphics, and Pixabay to source my music and sounds.`,
      },
    ],
    results: `Crafted 2 versions of this ad: 

    1 ) A 1-minute-long ad showcasing what the mug is and how it can help you.

    2 ) An additional 15-seconds ad, bringing in the Halloween spirit (this was around the time I recorded this video).`,
  },
  {
    slug: "while-standing",
    title: "​While Standing",
    youtubeId: "vpZ_pw4yFXI",
    role: ["Lead Video Editor"],
    genre: "non-narrative",
    year: 2022,
    runtime: "2:11",
    tools: ["Adobe Premiere Pro", "Pexels", "YouTube Audio"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb: "​A non-narrative film made with stock footage found on Pexels. ​​",
    summary:
      "What happens while you are standing still? Does the world keep moving on? ​​",
    objective:
      "Use images and videos to create a story with a clear theme without using dialogue and having it be narrative.",
    myMark: [
      {
        body: `I gathered stock footage from Pexels to capture the feeling of how time keeps moving on for others when one is standing still. I added filters to layer more of this feeling and used a calm yet melancholic melody.`,
      },
    ],
    results: `A 2-minute-long clip, showcasing a man standing still. While he is grieving the death of his loved one, we see snippets of other people’s lives. Although this was my intention, everyone has a different take on this film.`,
  },
  {
    slug: "warrior-on-the-run",
    title: "​Warrior on the Run",
    youtubeId: "f98G8l779Y0",
    role: ["Director", "Lead Video Editor"],
    genre: "non-narrative",
    runtime: "2:09",
    tools: ["Adobe Premiere Pro", "Pexels", "Pinterest", "YouTube Audio"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    year: 2022,
    blurb:
      '​n inspiration book: a possible film/ TV show with a collection of images. ​Logline: "When an apocalyptic warrior girl snaps to our reality, it is up to a middle-aged lonely lumberjack to confront the authorities from the present and future that are hunting her.”​',
    summary:
      "When an apocalyptic warrior girl snaps into our reality, it is up to a middle-aged lonely lumberjack to confront authorities from the present and future that are hunting her.​​",
    objective:
      "Learn how to create an inspirational book for a TV show series.",
    myMark: [
      {
        body: `I gathered images from Pinterest and Pexels to bring an idea of a show to life. This serves somewhat like a mood board. However, an inspirational book works to spark creativity based on capturing raw ideas. Warrior on the Run was inspired by the show The 100 with its own twist.`,
      },
    ],
    results: `A 2-minute inspirational book that includes the color palette, lighting inspiration, film inspirations, setting look, character designs, and props.`,
  },
  {
    slug: "the-possibilities-radio-show",
    title: "The Possibilities Radio Show",
    youtubeId: "E02GZcwC7UU",
    role: ["Writer", "Director", "Editor"],
    genre: "non-narrative",
    year: 2023,
    runtime: "5:20",
    tools: ["Adobe Premiere Pro", "Adobe Audition", "YouTube Audio"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​​​A radio show that was created for an Audio Production class. This is a fictional show with a show and an advertisement.",
    summary:
      "I always wondered what it takes to make a podcast, so I gave it a try.",
    objective:
      "Gain experience and exposure to writing, filming, and editing a podcast with different segments and a commercial. ",
    myMark: [
      {
        body: `I wrote and voiced my fictional podcast with an ad. I took the most frequent components in a radio show and created The Possibilities radio, exploring statistics and miracles that the world has. This was also my first time using Adobe Audition to play around with audio, especially for the ad.`,
      },
    ],
    results: `A 5-minute fictional radio show with all the components that a real radio show would have. `,
  },

  // Graphics
  {
    slug: "food-animation",
    title: "​Food Animation",
    youtubeId: "gYDbrRKWG4w",
    role: ["Animator", "Lead Video Editor"],
    genre: "motion-graphics",
    year: 2022,
    runtime: "0:31",
    tools: ["Adobe After Effects", "Microsoft Surface Paint 3D"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "A quick animation about food. The main focus of creating this video was to learn how to transition from one image to the next in a creative way.​​",
    summary:
      "I wanted to animate all of my favorite snacks and foods together.​",
    objective: "Making more visual transitions with various foods.",
    myMark: [{ body: `Drew and animated in After Effects.` }],
    results: `A 30-second clip showing an ongoing transition from different types of food.`,
  },
  {
    slug: "heaven-to-hell",
    title: "Heaven to Hell",
    youtubeId: "AbvnRyPzYfE",
    role: ["Animator", "Lead Video Editor"],
    genre: "motion-graphics",
    year: 2022,
    runtime: "0:20",
    tools: ["Adobe After Effects", "Microsoft Surface Paint 3D"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb: "​A short animation of words.​​",
    summary:
      "How can I make a visually smooth transition with two words that are opposite of each other? ​",
    objective: "Make an animated transition for two words.",
    myMark: [
      {
        body: `Selected heaven and hell to create a contrast of visuals. I drew the images and animated them together in After Effects.`,
      },
    ],
    results: `A 20-second clip where we visually see the contrast of heaven and hell.`,
  },
  {
    slug: "sweet-treats",
    title: "​Sweet Treats",
    youtubeId: "101ct0paqlw",
    role: ["Animator", "Lead Video Editor"],
    genre: "motion-graphics",
    year: 2022,
    runtime: "0:10",
    tools: ["Adobe After Effects", "Microsoft Surface Paint 3D"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​A motion graphics logo of a fictional company. All the images where animated with Microsoft Surface Paint 3D and edited in Adobe After Effects.​​",
    summary:
      "Back in high school, I created a logo for a fictional business. After creating that logo, I had the desire to make it into a motion graphic clip, in case I ever want to actually make this fictional business real.​",
    objective: "A short motion graphic clip for my small business.",
    myMark: [
      {
        body: `Using my logo, I animated additional images to make the clip. `,
      },
    ],
    results: `A 10-second clip for the fictional business that could be used as an end roll for the business videos.`,
  },
  {
    slug: "happiness-through-a-door",
    title: "​Happiness Through a Door by ​John Barrymore",
    youtubeId: "9muTP_aFIYQ",
    role: ["Animator", "Lead Video Editor"],
    genre: "motion-graphics",
    year: 2022,
    runtime: "0:20",
    tools: ["Adobe After Effects", "Microsoft Surface Paint 3D"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​This is an animation of a quote from John Barrymore. Used After Effects to create the animation.​",
    summary:
      "​Created a motion graphic inspired by the John Barrymore quote Happiness Through a Door.",
    objective: "Highlight the quote from John Barrymore.",
    myMark: [
      {
        body: `Using the Microsoft Paint 3d app, I pulled together various images. Once I had all the images done, I put them together and created the animation on Adobe After Effects.`,
      },
    ],
    results: `A 20-second clip that animates what the quote is about.`,
  },
  {
    slug: "surprise-under-the-long-grass",
    title: "Surprise Under the Long Grass",
    youtubeId: "rcLZ0mNNZpo",
    role: ["Animator", "Lead Video Editor"],
    genre: "motion-graphics",
    year: 2022,
    runtime: "0:30",
    tools: ["Adobe After Effects", "Microsoft Surface Paint 3D"],
    // skills: ["TODO", "TODO", "TODO", "TODO"],
    blurb:
      "​This is an animation of a quote from John Barrymore. Used After Effects to create the animation.​",
    summary: "Why not create a funny video using cutout? ",
    objective: "Use cutout to create a story about finding a treasure. ",
    myMark: [
      {
        body: `Animated and photoshopped images found on the internet to create a humorous short clip. I used images and cut out the parts needed for the short using`,
      },
    ],
    results: `A 30-second clip with a trolling ending.`,
  },
];
