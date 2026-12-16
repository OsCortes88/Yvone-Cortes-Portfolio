import JasmynRamirezProfilePic from "../assets/profilePics/jasmyn-ramirez.png";
import VivianaFaustoProfilePic from "../assets/profilePics/viviana-fausto.png";
import NoemiBecerraProfilePic from "../assets/profilePics/noemi-becerra.png";
import JohnMcDonoughProfilePic from "../assets/profilePics/john-mcdonough.png";
import VictorGonzalezProfilePic from "../assets/profilePics/victor-gonzalez.jpeg";
import NoraMonsenUtsiProfilePic from "../assets/profilePics/nora-monsen-utsi.jpeg";
import KameronWoodsProfilePic from "../assets/profilePics/kameron-woods.jpeg";
import LiannaWainwrightProfilePic from "../assets/profilePics/lianna-wainwright.jpeg";
import JuditElenaOsternLienProfilePic from "../assets/profilePics/judit-elena-ostern-lien.jpeg";
import AidanStanfordProfilePic from "../assets/profilePics/aidan-stanford.jpeg";
import AngelProfilePic from "../assets/profilePics/angel-g-manriquez.jpeg";
import HunterMccoyProfilePic from "../assets/profilePics/hunter-mccoy.jpeg";
import MicahStampsProfilePic from "../assets/profilePics/micah-stamps.jpeg";
import JuanDominguezProfilePic from "../assets/profilePics/juan-dominguez.jpeg";
import MaribelRomoProfilePic from "../assets/profilePics/maribel-romo.jpeg";
import YvoneCortesProfilePic from "../assets/profilePics/yvone-cortes-pic.png";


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
  "jasmyn-ramirez": {
    name: "Jasmyn Ramirez",
    photo: JasmynRamirezProfilePic,
    linkedin: "https://www.linkedin.com/in/jasmynramirez3/",
  },
  "kameron-woods": {
    name: "Kameron Woods",
    photo: KameronWoodsProfilePic,
    linkedin: "https://www.linkedin.com/in/kameron-woods-3b2b712b0/",
  },
  "lianna-wainwright": {
    name: "Lianna Wainwright",
    photo: LiannaWainwrightProfilePic,
    linkedin: "https://www.linkedin.com/in/lianna-wainwright-b52245413/",
  },
  "angel-g-manriquez": {
    name: "Angel G Manriquez",
    photo: AngelProfilePic,
    linkedin: "https://www.linkedin.com/in/angel-g-manriquez-3200b326a/",
  },
  "hunter-mccoy": {
    name: "Hunter McCoy",
    photo: HunterMccoyProfilePic,
    linkedin: "https://www.linkedin.com/in/hunter-mccoy-8812261a6/",
  },
  "spencer-garcia": { name: "Spencer Garcia" },
  "micah-stamps": {
    name: "Micah Stamps",
    photo: MicahStampsProfilePic,
    linkedin: "https://www.linkedin.com/in/micah-stamps-8a8b212b4/",
  },
  "juan-dominguez": {
    name: "Juan Dominguez",
    photo: JuanDominguezProfilePic,
    linkedin: "https://www.linkedin.com/in/juan-dominguez-5b542a267/",
  },
  "victor-gonzalez": {
    name: "Victor Gonzalez",
    photo: VictorGonzalezProfilePic,
    linkedin: "https://www.linkedin.com/in/victor-g-7b823926a/",
  },
  "armando-ramirez": { name: "Armando Ramirez" },
  "david-fernandes": {
    name: "David Fernandes",
    linkedin: "https://www.linkedin.com/in/david-fernandes-42049726a/",
  },
  "nora-monsen-utsi": {
    name: "Nora Monsen Utsi",
    photo: NoraMonsenUtsiProfilePic,
    linkedin: "https://www.linkedin.com/in/nora-monsen-utsi-678a5a32b/",
  },
  "judit-elena-ostern-lien": {
    name: "Judit Elena Ostern Lien",
    photo: JuditElenaOsternLienProfilePic,
    linkedin:
      "https://www.linkedin.com/in/judit-elena-%C3%B8stern-lien-35a033300/",
  },
  "andrew-ylanan": {
    name: "Andrew Ylanan",
    linkedin: "https://www.linkedin.com/in/andrew-ylanan-4a3227295/",
  },
  "yvone-cortes": { name: "Yvone Cortes", photo: YvoneCortesProfilePic, linkedin: "https://www.linkedin.com/in/yvone-cortes/" },
  "henrik-remoy": {
    name: "Henrik Remøy",
    linkedin: "https://www.linkedin.com/in/henrik-rem%C3%B8y-304314299/",
  },
  "aidan-stanford": {
    name: "Aidan Stanford",
    photo: AidanStanfordProfilePic,
    linkedin: "https://www.linkedin.com/in/aidan-stanford-7a0ab022b/",
  },
  "maribel-romo": {
    name: "Maribel Romo",
    photo: MaribelRomoProfilePic,
    linkedin: "https://www.linkedin.com/in/maribel-romo-b67b77221/",
  },
  "colin-munsell": { name: "Colin Munsell" },
  "austin-king": { name: "Austin King" },
  "noemi-becerra": {
    name: "Noemi Becerra",
    photo: NoemiBecerraProfilePic,
    linkedin: "https://www.linkedin.com/in/noemi-becerra/",
  },
  "viviana-fausto": {
    name: "Viviana Fausto",
    photo: VivianaFaustoProfilePic,
    linkedin: "https://www.linkedin.com/in/viviana-fausto-25943323b/",
  },
  "john-mcdonough": {
    name: "John McDonough",
    photo: JohnMcDonoughProfilePic,
    linkedin: "https://www.linkedin.com/in/john-mcdonough-8b47a4278/",
  },
};
