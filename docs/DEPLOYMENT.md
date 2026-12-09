# Deployment Guide

DAIVA NAADAM uses GitHub Actions to deploy the frontend to GitHub Pages.

## Live URL

```text
https://akhilsgdrive-debug.github.io/daiva-naadam/
```

## GitHub repository

```text
https://github.com/akhilsgdrive-debug/daiva-naadam
```

## Workflow file

```text
.github/workflows/deploy.yml
```

## What the workflow does

1. Runs on pushes to `main`.
2. Supports manual workflow dispatch.
3. Checks out the repository.
4. Installs dependencies.
5. Runs TypeScript checks.
6. Runs the production Vite build.
7. Copies `dist/index.html` to `dist/404.html` for GitHub Pages SPA routing.
8. Adds `.nojekyll`.
9. Uploads the Pages artifact.
10. Deploys to GitHub Pages.

## GitHub Pages settings

In repository settings:

1. Go to **Settings → Pages**.
2. Set source to **GitHub Actions**.
3. Ensure the environment is `github-pages`.
4. HTTPS is enabled by default for `github.io` pages.

## Required GitHub repository secrets

Add these under **Settings → Secrets and variables → Actions**:

```bash
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_AI_ASSISTANT_URL
VITE_NEWSLETTER_URL
VITE_CONTACT_URL
```

If secrets are missing, the frontend still builds but Firebase-powered actions are disabled by configuration checks.

## Vite base path

`vite.config.ts` contains:

```ts
base: '/daiva-naadam/'
```

This is required for GitHub Pages asset paths.

## SPA routing

The workflow creates:

```text
dist/404.html
```

This allows refreshes on routes such as `/daiva-naadam/stotrams` and `/daiva-naadam/content/om-namo-narayanaya` to fall back to the React app.

## Firebase backend deployment

The GitHub Pages workflow deploys only the static frontend. Deploy Firebase backend separately:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage,functions
```

## Manual verification checklist

After deployment:

- Open the homepage.
- Open `/stotrams`, `/temples`, `/festivals`, `/spiritual`.
- Open a detail page and refresh it.
- Search in Telugu and English.
- Toggle Telugu/English language.
- Toggle light/dark theme.
- Check mobile navigation.
- Confirm no Google Sign-In UI appears.
- If Firebase is configured, test registration, login, password reset, favourites and profile.
- If Functions are configured, test newsletter, contact and AI assistant.
