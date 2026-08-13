# CineMind AI

AI-powered cinematic movie discovery — built from a [Google Stitch](https://stitch.withgoogle.com) design, powered by [TMDB](https://www.themoviedb.org/).

## Pages

- **/** — Home with cinematic hero, AI picks, mood discovery
- **/discover** — Browse, filter, and live-search films via TMDB
- **/copilot** — Interactive AI film recommendation chat
- **/movie/[id]** — Movie detail pages (catalog)
- **/movie/detail/?tmdb=ID** — Live TMDB movie details
- **/dashboard** — Personal watchlist and cinema profile

## TMDB setup

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/signup)
2. Request an API key at [Settings → API](https://www.themoviedb.org/settings/api)
3. Copy `.env.example` to `.env.local` and add your key:

```bash
cp .env.example .env.local
# Edit .env.local with your TMDB API key
```

4. For **GitHub Pages live search**, add the same key as a repository secret:
   - Go to **GitHub → Settings → Secrets → Actions**
   - Add `TMDB_API_KEY` with your key
   - Every push to `main` will sync fresh movie data at build time

Without an API key, the app uses a curated fallback catalog of 12 films.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/cinemind-ai/](http://localhost:3000/cinemind-ai/).

Sync TMDB catalog manually:

```bash
npm run sync:tmdb
```

## Live site

**GitHub Pages:** [https://abhimarkzz.github.io/cinemind-ai/](https://abhimarkzz.github.io/cinemind-ai/)

Deployed automatically on every push to `main` via GitHub Actions.

## Design

The UI follows the **Cinematic Glassmorphism** design system exported from Stitch. See `DESIGN.md` for tokens, typography, and component guidelines.
