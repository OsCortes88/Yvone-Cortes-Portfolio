import JasmynRamirezProfilePic from "../assets/profilePics/jasmyn-ramirez.png";
import VivianaFaustoProfilePic from "../assets/profilePics/viviana-fausto.png";
import NoemiBecerraProfilePic from "../assets/profilePics/noemi-becerra.png";
import JohnMcDonoughProfilePic from "../assets/profilePics/john-mcdonough.png";

// Everyone who can show up in a project's credits, keyed by id.
// Projects point at these ids (`credits[].colaborators[].colaborator`), so a new photo or
// link only needs updating here once, no matter how many projects they're in.

/**
 * @typedef {Object} Colaborator
 * @property {string} name
 * @property {string} [photo]      Imported image or URL. Falls back to default-user.svg.
 * @property {string} [portfolio]  Full URL. The name links here first…
 * @property {string} [linkedin]   …then here. With neither, the name is plain text.
 */

/** @type {Record<string, Colaborator>} */
export const colaborators = {
  "jasmyn-ramirez": { name: "Jasmyn Ramirez", photo: JasmynRamirezProfilePic, linkedin: "https://www.linkedin.com/in/jasmynramirez3/" },
  "kameron-woods": { name: "Kameron Woods" },
  "lianna-wainwright": { name: "Lianna Wainwright" },
  "angel-g-manriquez": { name: "Angel G Manriquez" },
  "hunter-mccoy": { name: "Hunter McCoy" },
  "spencer-garcia": { name: "Spencer Garcia" },
  "micah-stamps": { name: "Micah Stamps" },
  "juan-dominguez": { name: "Juan Dominguez" },
  "victor-gonzalez": { name: "Victor Gonzalez" },
  "armando-ramirez": { name: "Armando Ramirez" },
  "david-fernandes": { name: "David Fernandes" },
  "nora-monsen-utsi": { name: "Nora Monsen Utsi" },
  "judit-elena-ostern-lien": { name: "Judit Elena Ostern Lien" },
  "andrew-ylanan": { name: "Andrew Ylanan" },
  "yvone-cortes": { name: "Yvone Cortes" },
  "henrik-remoy": { name: "Henrik Remøy" },
  "aidan-stanford": { name: "Aidan Stanford" },
  "maribel-romo": { name: "Maribel Romo" },
  "colin-munsell": { name: "Colin Munsell" },
  "austin-king": { name: "Austin King" },
  "noemi-becerra": { name: "Noemi Becerra", photo: NoemiBecerraProfilePic, linkedin: "https://www.linkedin.com/in/noemi-becerra/" },
  "viviana-fausto": { name: "Viviana Fausto", photo: VivianaFaustoProfilePic, linkedin: "https://www.linkedin.com/in/viviana-fausto-25943323b/" },
  "john-mcdonough": { name: "John McDonough", photo: JohnMcDonoughProfilePic, linkedin: "https://www.linkedin.com/in/john-mcdonough-8b47a4278/" },

};
