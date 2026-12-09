# దైవనాదం (DAIVA NAADAM)

**Where Devotion Finds Its Voice.**

DAIVA NAADAM is a premium bilingual Telugu devotional and spiritual platform featuring stotrams, mantras, devotional songs, temples, Hindu festivals, spiritual articles and a secure AI devotional assistant.

- **Repository:** https://github.com/akhilsgdrive-debug/daiva-naadam
- **Live website:** https://akhilsgdrive-debug.github.io/daiva-naadam/
- **Primary language:** Telugu
- **Secondary language:** English
- **Authentication:** Firebase Email/Password only
- **Google Sign-In:** Not implemented and intentionally prohibited

## Features

### Public devotional website

- Premium South Indian devotional design system using maroon, temple gold, ivory, deep brown and saffron.
- Sticky responsive navigation with Telugu labels, search, language switcher, theme toggle, account access and favourites shortcut.
- Cinematic homepage hero with daily devotional blessing card, copy/share actions and bilingual content.
- Dedicated sections and routes for:
  - దేవతలు / Gods & Goddesses
  - స్తోత్రాలు / Stotrams
  - మంత్రాలు / Mantras
  - భక్తి గీతాలు / Devotional Songs
  - దేవాలయాలు / Temples
  - పండుగలు / Festivals
  - ఆధ్యాత్మిక జ్ఞానం / Spiritual Knowledge
- Detail pages with breadcrumbs, source notes, related content, share button and favourite button.
- Telugu and English search across all sample content and published Firestore content.
- Audio player that plays only when an authorised audio URL exists. It does not simulate unavailable tracks.
- Newsletter and contact forms wired to secure Firebase Functions endpoints when configured.
- Floating devotional AI assistant wired to a Firebase Function Gemini proxy when configured.
- Static About, Contact, Privacy and Terms pages.
- SEO metadata, sitemap, robots.txt and GitHub Pages SPA fallback.

### User features

- Email/password registration.
- Email/password login.
- Email verification.
- Password reset.
- Persistent Firebase sessions.
- Secure logout.
- Protected profile page.
- User favourites stored in Firestore.
- Recently viewed content history stored in Firestore.
- No Google Sign-In, Google OAuth, Facebook login, Apple login or social login UI.

### Admin features

- Admin dashboard protected by Firebase custom claims.
- Overview metrics for users, articles, stotrams, songs, temples and newsletter subscribers.
- Content editor with Telugu title, English title, description, content body, category, author, tags, status, SEO title, SEO description, featured image and audio URL.
- Image/audio upload to Firebase Storage for authorised admins.
- Publish/unpublish status support.
- Server-side admin provisioning Function for existing admins.
- Firestore and Storage rules prevent users from becoming admins through frontend fields.

### AI assistant

The assistant named **దైవనాదం ఆధ్యాత్మిక సహాయకుడు** is implemented as a secure Firebase Function.

Rules enforced in the server prompt:

- Reply in Telugu or English based on visitor language.
- Be respectful and neutral.
- Distinguish traditional beliefs from historically verified facts.
- Never fabricate scripture quotations, verse numbers, temple timings, prices or official claims.
- Say when uncertain.
- Do not present one religious interpretation as universal.
- Do not expose Gemini API keys in frontend code.

## Technology stack

| Layer | Implementation |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS, custom design system |
| Icons | Lucide React |
| Routing | React Router, GitHub Pages-compatible basename `/daiva-naadam/` |
| Auth | Firebase Authentication, Email/Password only |
| Database | Firebase Firestore |
| Storage | Firebase Storage |
| Functions | Firebase Functions, Node 20 |
| AI | Gemini API through secure Firebase Function |
| Deployment | GitHub Actions to GitHub Pages |
| Hosting | GitHub Pages frontend, Firebase Functions backend |

## Repository structure

```text
daiva-naadam/
├── public/
│   ├── favicon.svg
│   ├── logo.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   ├── contexts/
│   ├── data/
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── functions/
│   ├── src/index.ts
│   ├── package.json
│   └── tsconfig.json
├── firebase/
│   ├── firestore.rules
│   ├── firestore.indexes.json
│   └── storage.rules
├── docs/
│   ├── ADMIN_SETUP.md
│   ├── DEPLOYMENT.md
│   ├── FIREBASE_SETUP.md
│   └── INSTALLATION.md
├── .github/workflows/deploy.yml
├── .env.example
├── .gitignore
├── firebase.json
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── README.md
└── LICENSE
```

## Local installation

```bash
git clone https://github.com/akhilsgdrive-debug/daiva-naadam.git
cd daiva-naadam
npm install
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:5173/daiva-naadam/`.

## Build and type check

```bash
npm run typecheck
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Firebase setup summary

1. Create a Firebase project.
2. Enable **Authentication → Email/Password** provider only.
3. Do not enable Google, Facebook, Apple or any social provider.
4. Create a Firestore database.
5. Enable Firebase Storage.
6. Install Firebase CLI locally and log in.
7. Deploy rules and indexes:

```bash
firebase use --add
firebase deploy --only firestore:rules,firestore:indexes,storage
```

8. Set the Gemini key as a Firebase Function secret:

```bash
firebase functions:secrets:set GEMINI_API_KEY
```

9. Deploy Functions:

```bash
cd functions
npm install
npm run build
cd ..
firebase deploy --only functions
```

10. Add the Firebase web config and Function URLs as GitHub repository secrets.

See `docs/FIREBASE_SETUP.md` for complete steps.

## Environment variables

Frontend variables are public and start with `VITE_`:

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_AI_ASSISTANT_URL=
VITE_NEWSLETTER_URL=
VITE_CONTACT_URL=
```

Server secrets must never be committed:

```bash
GEMINI_API_KEY
```

## Admin provisioning

Admin access is controlled with Firebase custom claims. Users cannot become admins by editing Firestore data or frontend fields.

Recommended initial admin process:

1. Create a normal email/password account in the live app.
2. Use Firebase Admin SDK locally or Cloud Shell to assign the first custom claim.
3. After one admin exists, use the `provisionAdmin` Function to grant admin access to additional users.

See `docs/ADMIN_SETUP.md`.

## GitHub Pages deployment

Deployment is handled by `.github/workflows/deploy.yml`.

The workflow:

1. Runs on pushes to `main` and manual dispatch.
2. Checks out code.
3. Installs dependencies.
4. Runs TypeScript checks.
5. Builds the Vite app.
6. Copies `index.html` to `404.html` for SPA routing.
7. Uploads the build artifact.
8. Deploys to GitHub Pages.

The Vite base path is set to `/daiva-naadam/` in `vite.config.ts`.

## Current configuration status

- GitHub repository: created and populated.
- GitHub Pages workflow: committed.
- Frontend build configuration: implemented.
- Firebase client integration: implemented, pending real Firebase project values.
- Email/password auth UI: implemented, pending Firebase config.
- Firestore and Storage rules: implemented.
- Firebase Functions: implemented, pending Firebase project deployment and Gemini key.
- AI assistant UI and server proxy: implemented, pending Function deployment and `VITE_AI_ASSISTANT_URL`.
- Admin dashboard: implemented, pending Firebase config and admin custom claim.

## Content policy

The repository includes sample devotional content and editorial introductions. It intentionally avoids fabricating sacred verses, temple timings, ticket prices or official claims. Sacred texts should be published only after source verification.

## License

This project is licensed under the MIT License. See `LICENSE`.
