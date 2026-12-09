# Deployment

## GitHub Pages

The workflow `.github/workflows/deploy.yml` runs on every push to `main` and on manual dispatch. It installs dependencies, type-checks, runs unit tests, builds Firebase Functions, builds the production frontend, creates a Pages-compatible `404.html`, uploads the artifact and deploys with the official Pages actions.

Repository Settings > Pages must use **GitHub Actions** as the source. The production address is:

`https://akhilsgdrive-debug.github.io/daiva-naadam/`

Vite uses `base: '/daiva-naadam/'`, while React Router uses `import.meta.env.BASE_URL`. The copied `404.html` allows GitHub Pages to return the app shell for direct navigation. BrowserRouter then restores the requested path.

## Firebase backend

Firebase is deployed separately because GitHub Pages is static. Follow `FIREBASE_SETUP.md` to deploy Firestore rules, indexes, Storage rules and Functions. GitHub Actions does not deploy Firebase and has no server key.

## Troubleshooting

- Blank page: confirm Vite base is `/daiva-naadam/` and inspect the Pages workflow.
- Sign-in disabled: set all six Firebase client values and enable Email/Password.
- `auth/unauthorized-domain`: add `akhilsgdrive-debug.github.io` to Firebase authorised domains.
- Admin denied: set the custom claim and sign out/in for a fresh ID token.
- AI setup response: deploy Functions, set `GEMINI_API_KEY`, then set `VITE_AI_ASSISTANT_URL`.
- Firestore permission denied: deploy the checked-in rules and verify content has `publicationStatus: 'published'`.
