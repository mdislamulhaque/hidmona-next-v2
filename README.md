# Hidmona — Next.js

This project has been migrated from Vite + React to Next.js App Router.

## Requirements

- Node.js 20.9+ (Node 22 LTS recommended)
- npm 10+

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:3000

## Production

```bash
npm run build
npm start
```

## Migration notes

- Vite entrypoint (`src/main.tsx`) removed.
- Vite config removed.
- Next.js App Router added under `src/app`.
- Tailwind CSS v4 is configured through PostCSS.
- Existing React components, Context API, localStorage persistence, dashboard and transfer flow were preserved.
- The current app is intentionally kept as a client-side application because its existing state and browser APIs rely on localStorage/window/document.
