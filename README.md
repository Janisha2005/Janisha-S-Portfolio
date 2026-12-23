# Janisha S. – Portfolio
React + TypeScript + Vite + Tailwind + Framer Motion. Static site, no backend required.

## Run
    npm install
    cp .env.example .env   # fill in values
    npm run dev            # http://localhost:5173
    npm run build          # output in dist/

## Before publishing
- Put your resume at `public/resume.pdf` (the Download Resume buttons point to it).
- Edit all `[EDIT]` placeholders in `src/data.ts` (repo links, screenshots, certificate links, journal entries, QueryPilot features).
- Contact form: create a free form at formspree.io and set `VITE_FORM_ENDPOINT`; set `VITE_CONTACT_EMAIL`. Without the endpoint the form shows an honest "not configured" error.
- Add real screenshots under `public/screens/`.

## Deploy
- GitHub Pages: `npm run build`, then publish `dist/` (e.g. gh-pages branch or the Pages Action). Uses hash routing and relative base, so no server rewrites are needed.
- Cloudflare Pages: build command `npm run build`, output `dist`, add the env vars in project settings.
