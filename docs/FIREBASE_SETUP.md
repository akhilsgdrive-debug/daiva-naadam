# Firebase Setup

## 1. Create and register the project

1. Create a Firebase project.
2. Register a Web app. Do not enable Google Analytics unless you want and document it.
3. Copy the public client values into `.env` locally and GitHub Actions repository secrets for production.
4. Add `akhilsgdrive-debug.github.io` under Authentication > Settings > Authorised domains.

## 2. Authentication

Under Authentication > Sign-in method, enable **Email/Password** only. Leave Google, Facebook, Apple, phone and all other identity providers disabled. Enable email verification templates and password reset templates. The application contains no OAuth provider code or social login UI.

## 3. Firestore and Storage

Create Firestore in production mode and a Storage bucket. Install Firebase CLI, sign in, select the project, then deploy the checked-in rules and indexes:

```bash
npm install -g firebase-tools
firebase login
cp .firebaserc.example .firebaserc
# Replace the example project id in .firebaserc
firebase deploy --only firestore:rules,firestore:indexes,storage
```

Collections are created on first write: `users`, `deities`, `stotrams`, `mantras`, `songs`, `temples`, `festivals`, `articles`, `categories`, `newsletterSubscribers`, `contactMessages`, and `siteSettings`. User favourites and recently viewed items are private subcollections under `users/{uid}`.

## 4. AI function

The Gemini key is a server-only Firebase secret and must never use a `VITE_` variable:

```bash
firebase functions:secrets:set GEMINI_API_KEY
npm install --prefix functions
npm run build --prefix functions
firebase deploy --only functions
```

Copy the deployed HTTPS URL for `devotionalAssistant` into the GitHub repository secret `VITE_AI_ASSISTANT_URL`. The endpoint limits prompt length, checks origins, rate-limits by IP, returns no cacheable responses and instructs the model not to invent scripture, dates, references, temple timings or prices.

## 5. Production variables

Set these repository Actions secrets:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_AI_ASSISTANT_URL`

Firebase Web configuration is public by design. Security depends on Auth, checked-in rules, Storage controls and server claims. Never add service-account JSON or `GEMINI_API_KEY` to GitHub.
