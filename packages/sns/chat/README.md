# Rsbuild Project

## 1 - Setup

Switch node version with nvm:

```bash
nvm use
```

Install the dependencies:

```bash
bun install
```

## 2 - ENV

```bash
cp .env.example .env
```

set PUBLIC_CHAT_API_ENDPOINT to your chat api endpoint.

Keep PUBLIC_QUESTIONS_API_ENDPOINT defined even if empty: if the variable is
missing at build time the widget crashes on load.

## 3 - Get Started

Start the dev server:

```bash
bun dev
```

Build the app for production:

```bash
NODE_ENV=production bun run build
```

Without bun (Node 22, see .nvmrc):

```bash
npm ci
NODE_ENV=production npm run build
```

The build is written to `public/chat-app` (gitignored), not `public/chat`:
a `public/chat` folder would shadow the Laravel `/chat` route (403).
