# CineMind AI

AI-powered cinematic movie discovery — built from a [Google Stitch](https://stitch.withgoogle.com) design.

## Pages

- **/** — Home with cinematic hero, AI picks, mood discovery
- **/discover** — Browse and search films by genre
- **/copilot** — Interactive AI film recommendation chat
- **/movie/[id]** — Movie detail pages
- **/dashboard** — Personal watchlist and cinema profile

## Design

The UI follows the **Cinematic Glassmorphism** design system exported from Stitch. See `DESIGN.md` for tokens, typography, and component guidelines.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Live site

**GitHub Pages:** [https://abhimarkzz.github.io/cinemind-ai/](https://abhimarkzz.github.io/cinemind-ai/)

Deployed automatically on every push to `main` via GitHub Actions.

## Deploy to Vercel (optional)

### Option 1: Vercel CLI

```bash
npx vercel
```

Follow the prompts to link your project. Production deploy:

```bash
npx vercel --prod
```

### Option 2: GitHub + Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository — Vercel auto-detects Next.js
4. Click **Deploy**

No environment variables are required for the current demo.
