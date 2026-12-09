# Firebase Setup

DAIVA NAADAM uses Firebase for authentication, Firestore, Storage and server-side Functions.

## 1. Create a Firebase project

Create a project in the Firebase console and register a Web app.

Copy the web app config into local `.env` and GitHub Actions secrets:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Firebase web config is public. Security is enforced through Auth, Firestore rules, Storage rules and server-side Functions.

## 2. Enable Email/Password authentication only

In Firebase Console:

1. Go to **Authentication → Sign-in method**.
2. Enable **Email/Password**.
3. Keep **Google**, **Facebook**, **Apple**, **GitHub**, phone and all social providers disabled.

The frontend contains no Google Sign-In button, provider configuration, OAuth redirect or social-login UI.

## 3. Create Firestore

Create a Firestore database. Production mode is recommended.

Deploy rules and indexes:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

Implemented collections:

- `users`
- `deities`
- `stotrams`
- `mantras`
- `songs`
- `temples`
- `festivals`
- `articles`
- `categories`
- `favorites`
- `history`
- `playlists`
- `newsletterSubscribers`
- `contactMessages`
- `siteSettings`
- `adminAudit`
- `rateLimits`

## 4. Enable Storage

Enable Firebase Storage and deploy rules:

```bash
firebase deploy --only storage
```

Storage policy:

- Public read for approved content media under `content/**`.
- Admin-only upload for content images and authorised audio.
- User-owned image area under `users/{uid}/**`.
- File size cap of 25 MB in rules.
- Only images and audio are accepted for content uploads.

## 5. Configure Functions

Install dependencies:

```bash
cd functions
npm install
npm run build
cd ..
```

Set the Gemini key securely:

```bash
firebase functions:secrets:set GEMINI_API_KEY
```

Deploy Functions:

```bash
firebase deploy --only functions
```

Functions included:

| Function | Purpose |
|---|---|
| `devotionalAssistant` | Secure Gemini proxy for the spiritual assistant |
| `subscribeNewsletter` | Validated newsletter subscription endpoint |
| `submitContact` | Validated contact form endpoint |
| `provisionAdmin` | Server-side admin custom-claim provisioning for existing admins |

## 6. Add Function URLs to frontend secrets

After deployment, copy Function URLs into GitHub repository secrets:

```bash
VITE_AI_ASSISTANT_URL=https://asia-south1-YOUR_PROJECT.cloudfunctions.net/devotionalAssistant
VITE_NEWSLETTER_URL=https://asia-south1-YOUR_PROJECT.cloudfunctions.net/subscribeNewsletter
VITE_CONTACT_URL=https://asia-south1-YOUR_PROJECT.cloudfunctions.net/submitContact
```

Also add them to local `.env` for local development.

## 7. Deploy all Firebase configuration

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage,functions
```

## Security notes

- Do not commit `.env`.
- Do not commit service-account JSON files.
- Do not put `GEMINI_API_KEY` in GitHub Pages or any `VITE_` variable.
- Admin state is checked through Firebase custom claims only.
- Firestore rules reject frontend-created `admin`, `role` and `claims` fields in user documents.
- Newsletter/contact public writes go through Functions, not direct Firestore writes.
