# Portfolio — Viet Nguyen

Personal portfolio site. Monochrome editorial design, custom cursor, mouse-following
spotlight grid, and a Claude-powered chatbot that answers questions about me.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Claude API · Vitest

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

The chatbot works out of the box with built-in rule-based answers. To enable the
real Claude API (Haiku):

```bash
cp .env.example .env.local
# add your key: ANTHROPIC_API_KEY=sk-ant-...
```

## Test and build

```bash
npm test           # vitest — chatbot fallback + content integrity
npm run build      # production build
```

## Structure

```
app/
  layout.tsx       theme init, fonts, cursor + grid layers
  page.tsx         section assembly
  api/chat/        Claude API route with rule-based fallback
components/        one component per section / effect
lib/data.ts        ALL site content — edit here
lib/chatFallback.ts
tests/             vitest suites
public/            resume PDF
```

## Deploy

Built for Vercel: import the repo, set `ANTHROPIC_API_KEY` in project settings,
deploy. No other configuration needed.
