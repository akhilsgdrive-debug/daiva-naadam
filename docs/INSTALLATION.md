# Installation

## Requirements

- Node.js 20
- npm 10 or later
- A Firebase project for account, database, storage and server features

## Local frontend

```bash
git clone https://github.com/akhilsgdrive-debug/daiva-naadam.git
cd daiva-naadam
npm install
cp .env.example .env
npm run dev
```

Without Firebase variables the public editorial demo still runs. Account, favourites, newsletter, contact, CMS and AI features display honest setup states instead of simulated success.

## Quality checks

```bash
npm run typecheck
npm test
npm run build
npm install --prefix functions
npm run build --prefix functions
```

The Vite build uses `/daiva-naadam/` as its production base. Local Vite development continues to resolve routes normally.
