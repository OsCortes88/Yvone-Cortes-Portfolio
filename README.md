# Yvone Cortes Portfolio

Portfolio website for Yvone Cortes, a video editor focused on film and entertainment. It shows her projects, filmography, testimonials and resume, and has a contact form that emails her.

**Live site:** https://yvonec.me

## Tech stack

| Part | Tools |
| --- | --- |
| Site | React 19, React Router 7, Vite 8, JavaScript |
| Styling | Tailwind CSS v4 (theme lives in `src/index.css`, there is no `tailwind.config.js`) |
| Hosting | GitHub Pages, deployed with a GitHub Action |
| Domain | Cloudflare |
| Contact form | Cloudflare Worker, with Turnstile as the captcha |

## Getting started

You need Node 22.19 or newer in the 22.x line, or Node 24+.

```bash
npm install
npm run dev
```

Open http://localhost:5173. Everything works without the Worker except sending the contact form.

### Run the contact form locally

In a second terminal:

```bash
cd cloudflare-worker
npm install
cp .dev.vars.example .dev.vars
npm run dev
```

The site uses `http://localhost:8787` and Cloudflare's test captcha key in development. Local runs don't send real email.

## Commands

Run these from the project root.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site with live reload |
| `npm run build` | Builds to `dist/`, then runs `scripts/prerender.js` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```text
├── cloudflare-worker/     Contact form backend (its own package.json)
├── public/                Files served as they are: banner, icons, previews, resume
├── scripts/prerender.js   Writes an HTML file per page after each build
└── src/
    ├── assets/            Images imported by components
    ├── components/        Shared components, plus a folder for each page's own
    ├── data/              Site content (start here to change text or projects)
    ├── pages/             One component per route
    ├── utils/             Helper functions
    ├── App.jsx            Routes
    └── index.css          Fonts, colors and base styles
```

## Updating content

Most changes only need a file in `src/data/`.

| To change | Edit |
| --- | --- |
| Projects and genres | `projects.js` |
| People in project credits | `people.js` |
| Reel, clients, services, toolkit | `home.js` |
| Filmography | `filmography.js` |
| Testimonials | `testimonials.js` |
| Page titles and descriptions | `pageMeta.js` |
| Social links and site address | `site.js` |
| Resume | Replace `public/resume.pdf`, keeping the same name |

### Add a project

Add an object to `projects` in `src/data/projects.js`:

```js
{
  slug: "my-short-film",        // becomes /projects/my-short-film
  title: "My Short Film",
  genre: "short-films",         // must match a genre id in the same file
  role: ["Editor", "Colorist"], // the first one shows on cards
  year: 2026,
  blurb: "One line for the card.",
  youtubeId: "VIDEO_ID",        // the part after v= in the YouTube link
  featured: 1,                  // optional: 1 is the large spot, then 2, 3
}
```

The detail page has more optional fields, such as `objective`, `myMark`, `results`, `credits` and `awards`. They are described in the comments at the top of `projects.js`. Leave one out and its section doesn't show.

## Deployment

### Site

A GitHub Action builds the site and publishes it to GitHub Pages.

The build also creates an HTML file for every page, `404.html` and `sitemap.xml`. This gives link previews the right title and image, and makes refreshing any page work.

Two settings must match where the site is hosted. Change them together:

| Setting | Value for the custom domain |
| --- | --- |
| `base` in `vite.config.js` | `"/"` |
| `SITE_URL` in `src/data/site.js` | `"https://yvonec.me"` |

### Contact form Worker

The Worker is deployed separately from the site (make sure to set the `account_id` in `cloudflare-worker/wrangler.jsonc` to yvone's cloudflare account id):

```bash
cd cloudflare-worker
npm run deploy
```

Set the private values once per Cloudflare account:

```bash
npx wrangler secret put TURNSTILE_SECRET
npx wrangler secret put CONTACT_TO
```

| Value | Where it goes |
| --- | --- |
| `TURNSTILE_SECRET`, `CONTACT_TO` | Worker secrets, never in the code |
| `account_id`, `ALLOWED_ORIGINS`, `FROM_EMAIL`, allowed sender address | `cloudflare-worker/wrangler.jsonc` |
| Worker URL, Turnstile site key | `src/data/contact.js` (both are public) |

`CONTACT_TO` must be an address verified in Cloudflare. The list of topics appears in both `ContactForm.jsx` and the Worker's `src/index.js`, so update both or the Worker will reject the new topic.

## Before you commit

- Run `npm run lint` and `npm run build`.
- Check `git status` for anything unexpected.
- Never commit `.dev.vars` or any secret key.
