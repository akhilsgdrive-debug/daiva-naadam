# దైవనాదం (DAIVA NAADAM)

**Where Devotion Finds Its Voice.** A bilingual, Telugu-first devotional and spiritual publication built with React, TypeScript, Vite, Firebase and GitHub Pages.

Live frontend: `https://akhilsgdrive-debug.github.io/daiva-naadam/`

> The public editorial demo works without credentials. Firebase-backed accounts, favourites, subscriptions, contact storage, CMS and AI require the manual project configuration described below. The interface never simulates a successful backend action.

## Features

- Telugu and English interface with saved language preference
- Premium responsive South Indian devotional visual system
- Deities, stotrams, mantras, authorised-audio catalogue, temples, festivals and spiritual articles
- Bilingual search, category filters and local search history
- Light/dark themes and accessible mobile navigation
- Audio player that activates only when a real `audioUrl` exists
- Email/password registration, login, verification status, reset and logout
- Private favourites and recently viewed Firestore subcollections
- Admin CMS protected by server-issued Firebase custom claims
- Firestore and Storage rules, indexes and secure initial admin script
- Firebase Function proxy for Gemini with origin, input and rate controls
- Newsletter and contact persistence with validation
- Page metadata, canonical links, sitemap, robots file and GitHub Pages route fallback
- TypeScript checks, unit tests, Functions build and automatic Pages deployment

No Google Sign-In, Google OAuth, Facebook, Apple or social authentication is implemented.

## Stack

| Layer | Implementation |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind base, custom CSS, Lucide icons |
| Routing | React Router with GitHub Pages base and 404 app-shell fallback |
| Authentication | Firebase email/password only |
| Data and files | Firestore and Firebase Storage |
| Server | Firebase Functions on Node 20 |
| AI | Gemini called only by a server-side Function |
| CI/CD | GitHub Actions and GitHub Pages |

## Repository structure

```text
.github/workflows/deploy.yml     CI, tests, build and Pages deployment
public/                          logo, favicon, robots and sitemap
src/components/                  navigation, cards, player, SEO, assistant
src/contexts/                    auth, language, theme and catalogue state
src/data/                        clearly identified editorial demo records
src/pages/                       public, account, profile and admin routes
src/services/                    Firebase and user-data access
src/styles/                      responsive brand design system
src/utils/                       search and tests
firebase/                        Firestore indexes/rules and Storage rules
functions/                       secure AI and admin Functions
scripts/                         initial admin provisioning
 docs/                           installation, Firebase, admin and deployment
```

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

See `docs/INSTALLATION.md` for checks and build commands.

## Firebase and environment setup

Follow `docs/FIREBASE_SETUP.md`. The frontend needs the six public Firebase Web values shown in `.env.example`. Put them into local `.env` and GitHub Actions secrets. The Gemini key is server-only and belongs in Firebase Secret Manager as `GEMINI_API_KEY`, never in `.env` or GitHub Pages variables.

Enable **Email/Password only** in Firebase Authentication. Add the GitHub Pages domain to authorised domains. Deploy the checked-in Firestore and Storage rules before enabling account features.

## Admin provisioning

Admin status is a Firebase custom claim and cannot be changed through frontend data. Follow `docs/ADMIN_SETUP.md` to provision the first verified account on a secure local machine. Never commit a service account.

## Build and test

```bash
npm run typecheck
npm test
npm run build
npm install --prefix functions
npm run build --prefix functions
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`. The workflow checks TypeScript, runs tests, builds Functions for verification, creates the frontend and deploys `dist` with official GitHub Pages actions. See `docs/DEPLOYMENT.md`.

## Content integrity

The repository includes editorial demonstration summaries, not fabricated sacred verses. Full sacred text is intentionally omitted until a recognised edition is selected and credited. Festival records do not claim fixed dates until a year, source and Asia/Kolkata basis are verified. Temple records do not invent timings, prices or official links. Audio controls do not claim playback when no authorised file exists.

## Licence

MIT. Third-party sacred texts, translations, images and recordings may have separate rights and must be reviewed before publication.
