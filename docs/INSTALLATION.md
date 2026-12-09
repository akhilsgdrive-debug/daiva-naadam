# Installation Guide

This guide sets up the DAIVA NAADAM frontend locally.

## Prerequisites

- Node.js 20 or later
- npm 10 or later
- Git
- A Firebase project if you want authentication, Firestore, Storage and Functions to work locally

## Clone the repository

```bash
git clone https://github.com/akhilsgdrive-debug/daiva-naadam.git
cd daiva-naadam
```

## Install dependencies

```bash
npm install
```

## Configure environment variables

```bash
cp .env.example .env
```

Fill in the Firebase web app values in `.env`:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

For backend-powered forms and AI assistant, add the deployed Function URLs:

```bash
VITE_AI_ASSISTANT_URL=
VITE_NEWSLETTER_URL=
VITE_CONTACT_URL=
```

If these are blank, the UI stays honest: it shows that the feature is not configured and does not pretend success.

## Run the app

```bash
npm run dev
```

Open:

```text
http://localhost:5173/daiva-naadam/
```

The project uses the same `/daiva-naadam/` base path locally and on GitHub Pages to catch asset-path issues early.

## Type check

```bash
npm run typecheck
```

## Production build

```bash
npm run build
```

Output is generated in `dist/`.

## Preview production build

```bash
npm run preview
```

## Functions local setup

```bash
cd functions
npm install
npm run build
```

To run emulators, install and configure Firebase CLI first:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase emulators:start
```

## Common installation problems

### Firebase is not configured

The app still loads. Auth, favourites, newsletter, contact and assistant actions show clear configuration messages instead of fake success states.

### Assets are missing on GitHub Pages

Confirm `vite.config.ts` contains:

```ts
base: '/daiva-naadam/'
```

### Direct route refresh fails

The deployment workflow copies `dist/index.html` to `dist/404.html`. GitHub Pages uses that fallback for SPA routes.
