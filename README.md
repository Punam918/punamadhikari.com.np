# Punam Adhikari — AI Engineer Portfolio

A responsive book-style portfolio for Punam Adhikari, with editorial typography, a portrait introduction, numbered chapters, and animated page turns.

## Included

- Twelve book spreads covering the profile, experience, education, projects, expertise, and contact
- English and German editions with a remembered language preference
- Chapter navigation, page selector, keyboard arrows, touch swipes, and browser history
- Reduced-motion support and accessible page announcements
- Project notes on Meridian, MCP Newsletter Studio, CiteMind-AI-RAGOps, DevPilot, VerityLake, and LLM120
- Downloadable English and German CVs matching the selected language, plus linked credentials
- SEO, Open Graph metadata, JSON-LD, sitemap, robots.txt, favicon, and 404 page
- Cloudflare Workers static-assets configuration
- No framework or build step; the small icon set is embedded as inline SVG

## Adding a screenshot or video to a project

Every entry in `projectPages` (in `public/assets/script.js`) can show media under its bullet points. Put the file in
`public/assets/project-images/` (not a folder named `projects`, which `.gitignore` excludes) and add one or both of:

```js
image: { src: "/assets/project-images/my-project.png", width: 1440, height: 900,
         en: "Alt text", de: "Alternativtext" },
video: { src: "/assets/project-images/my-project.mp4", width: 1920, height: 1080,
         en: "Describes the video", de: "Beschreibt das Video",
         caption: { en: "Demo · 40 s", de: "Demo · 40 s" } },
```

With both, the video is shown and the image becomes its poster frame. Keep videos under about 10 MB (H.264 MP4);
Cloudflare serves static files up to 25 MB.

## Project structure

```text
punam-ai-portfolio/
├── public/
│   ├── assets/
│   │   ├── favicon.svg
│   │   ├── og-image.png
│   │   ├── Punam_Adhikari_CV_2026.pdf
│   │   ├── Punam_Adhikari_2026_Resume_Deutsch.pdf
│   │   ├── script.js
│   │   └── styles.css
│   ├── 404.html
│   ├── _headers
│   ├── index.html
│   ├── manifest.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
├── .gitignore
├── DEPLOYMENT.md
├── LICENSE
├── package.json
├── README.md
└── wrangler.jsonc
```

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Wrangler will print a local URL, normally `http://localhost:8787`.

For a dependency-free preview, you can also run:

```bash
python3 -m http.server 8000 --directory public
```

Then open `http://localhost:8000`.

## Run with Docker Compose

Requirements: Docker Desktop or Docker Engine with the Compose plugin.

```bash
npm run docker:build
npm run docker:up
```

Open `http://localhost:8080`. The Compose service serves the same files in
`public/` through Nginx, which is useful for a production-style local preview.

To use another host port, set `PORT` before starting it:

```bash
PORT=3000 npm run docker:up
```

Stop the container with:

```bash
npm run docker:down
```

## Deploy

```bash
npm install
npm run deploy
```

The Worker name is already set to `punamadhikari-com-np`, matching the existing Cloudflare Worker. See `DEPLOYMENT.md` for GitHub and Cloudflare dashboard steps.

## Easy edits

Localized content lives in the `editions` object in `public/assets/script.js`.

- Bio, experience, education, projects, and interface translations: edit the English and German copy in `public/assets/script.js`
- Metadata and static page structure: edit `public/index.html`
- Colors and layout: edit the variables at the top of `public/assets/styles.css`
- Interactions: edit `public/assets/script.js`
- CV content and regeneration are documented in [cv/README.md](cv/README.md).
- Social links: edit `github`, `linkedin`, and `email` in `public/assets/script.js`

## Notes

Project names, technology names, and official credential names are preserved across translations. Google Fonts provide DM Sans and Libre Caslon Display, with system-font fallbacks.
