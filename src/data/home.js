import SalinasValleyChamberLogo from "../assets/companyLogos/salinas-valley-chamber.webp";
import DigitalNestLogo from "../assets/companyLogos/digital-nest.png";
import BizzNestLogo from "../assets/companyLogos/bizznest.png";
import MazloLogo from "../assets/companyLogos/mazlo.png";
import SalinasHighSchoolLogo from "../assets/companyLogos/salinas-high-school.png";
import {
  AudioLines,
  Contrast,
  Film,
  Palette,
  PenTool,
  Scissors,
  Smartphone,
  Sparkles,
} from "lucide-react";

// Content for the home page. Plain data (no JSX) so it's easy to edit.
// TODO: confirm the copy marked below with Yvone.

/** Showreel: the hero player and the "Watch reel" button both use this. */
export const reel = {
  year: 2025,
  title: "Reel Demo 2025 Yvone Cortes",
  youtubeId: "umA-x2U8Fp0",
};

/** Full YouTube page for a video (opens outside the site). */
export const youtubeWatchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;

export const hero = {
  roles: "Video Editor · Content Creator · Digital Marketer",
  // TODO: confirm wording with Yvone
  pitch:
    "I edit short films, brand videos and social content that help people and organizations tell their story.",
};

/**
 * "Edited for" banner. `logo` is optional: without one, the name shows as text.
 *
 * Logos: SVG if possible, else transparent WebP/PNG, exported 80px tall
 * (2x the 40px they display at), trimmed of empty space, under ~15 KB.
 * Put them in src/assets/companyLogos/ and import them, e.g.
 *   import digitalNestLogo from "../assets/companyLogos/digitalnest.svg";
 *   { name: "DigitalNEST", logo: digitalNestLogo, width: 240, height: 80 }
 * `width`/`height` = the file's real pixel size. The browser uses them to
 * reserve the logo's space before it loads, so the page doesn't jump (CLS).
 *
 * `stacked: true` for logos with the icon above the text (shows taller).
 *
 * @type {{ name: string, logo?: string, width?: number, height?: number, stacked?: boolean }[]}
 */
export const clients = [
  { name: "DigitalNEST", logo: DigitalNestLogo, width: 240, height: 80, stacked: true },
  { name: "BizzNEST", logo: BizzNestLogo, width: 240, height: 80 },
  { name: "Mazlo", logo: MazloLogo, width: 240, height: 80 },
  { name: "Salinas Valley Chamber of Commerce", logo: SalinasValleyChamberLogo, width: 240, height: 80, stacked: true },
  { name: "Salinas High School", logo: SalinasHighSchoolLogo, width: 240, height: 80, stacked: true  },
];

/**
 * "What I Do" cards. `icon` = any lucide-react icon (lucide.dev/icons).
 * @type {{ title: string, body: string, icon: import("lucide-react").LucideIcon }[]}
 */
export const services = [
  {
    title: "Editing & Story",
    body: "Shaping raw footage into a clear story with pacing, structure and emotion.",
    icon: Scissors,
  },
  {
    title: "Social-first Video",
    body: "Vertical cuts, captions and hooks built for Reels, TikTok and Shorts.",
    icon: Smartphone,
  },
  {
    title: "Motion Graphics",
    body: "Titles, lower thirds and animated text that match a brand.",
    icon: Sparkles,
  },
  {
    title: "Color & Sound",
    body: "Color correction, grading and audio cleanup for a finished look.",
    icon: Palette,
  },
];

/**
 * "Toolkit" under What I Do. A tool can be in more than one category.
 * `icon` = any lucide-react icon (lucide.dev/icons).
 * TODO: confirm with Yvone (Resolve for color? still using Paint 3D?)
 * @type {{ category: string, icon: import("lucide-react").LucideIcon, tools: string[] }[]}
 */
export const toolkit = [
  {
    category: "Video Editing",
    icon: Film,
    tools: ["Adobe Premiere Pro", "DaVinci Resolve", "WeVideo"],
  },
  {
    category: "Graphics & Motion",
    icon: PenTool,
    tools: ["Adobe After Effects", "Canva", "Paint 3D"],
  },
  {
    category: "Audio & Sound",
    icon: AudioLines,
    tools: ["Adobe Audition"],
  },
  {
    category: "Color Grading",
    icon: Contrast,
    tools: ["DaVinci Resolve"],
  },
];
