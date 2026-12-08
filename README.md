# Muzovo (gear-exchange)

A marketplace for buying and selling used guitars, built for the Polish market. It runs on the web and as an Android app.

> **Status:** the project is no longer live. The hosted app and its Firebase backend have been shut down, so you need your own Firebase project to run it.

## Features

- **Listings:** add and edit offers, with photos rotated in the browser and resized to WebP before upload.
- **Filters:** categories, price range and guitar parameters, with sorting by date or price.
- **Location:** pick a city to see how far away each offer is.
- **Chat:** real-time messages between buyer and seller, with unread counters.
- **AI suggestions:** fill in a guitar's parameters from its model name.
- **Favourites and accounts:** sign in with e-mail or Google, save offers and manage your own.
- **Extras:** a searchable guitar glossary and a luthier page.
- **Polish and English** interface, light and dark themes.

## Tech stack

| Layer       | Technology                                                      |
| ----------- | --------------------------------------------------------------- |
| Frontend    | Nuxt 3, Vue 3, TypeScript, SCSS                                 |
| Backend     | Firebase (Auth, Firestore, Realtime Database, Storage, Hosting) |
| Bot defence | Firebase App Check with reCAPTCHA v3                            |
| AI          | OpenAI API, called from a Nuxt server route                     |
| Maps        | Google Maps Places autocomplete                                 |
| Mobile      | Capacitor (Android)                                             |

## How it works

- **Listings** live in the Firestore `guitars` collection. The client loads active offers once, then filters them in the browser, so changing a filter needs no extra request.
- **Filter definitions** are stored in Firestore too, which means new brands or parameters don't need a deploy.
- **Chat** uses the Realtime Database. Each message is written to both the sender's and the recipient's path.
- **The OpenAI key stays on the server.** The browser only talks to `server/api/openai.ts`.

## Project structure

```
├── pages/          # Routes: listing, offer details, glossary, luthiers, legal pages
├── components/     # UI: listings, filters, forms, account, chat
├── composables/    # Auth, products, favourites, filters, chat, theme
├── server/api/     # OpenAI proxy
├── utils/          # Image processing, uploads, distance calculation
├── data/           # Glossary and static content
├── android/        # Capacitor Android project
└── *.rules, database.rules.json   # Firebase security rules
```

## Getting started

You need Node.js 20 and a Firebase project with Auth, Firestore, Realtime Database and Storage enabled.

```bash
npm install
cp .env.example .env   # then fill in your keys
npm run dev            # http://localhost:3000
```

App Check uses a reCAPTCHA site key set in `plugins/firebase.client.ts`. Replace it with your own.

## Deployment

Set your own project in `.firebaserc` and `firebase.json`, and review the security rules first.

```bash
npm run deploy
```

For Android:

```bash
npx nuxi generate
npx cap sync android
npx cap open android
```
