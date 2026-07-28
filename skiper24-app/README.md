# Tik Tik Color List

A dark, interactive color-list UI: click a swatch to check it off with a
spring-animated tick, a filling progress ring, and a smooth reorder as
checked items settle to the bottom. Built with Next.js 14 (App Router),
Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

**Option A — CLI**

```bash
npm i -g vercel
vercel
```

**Option B — Git**

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset "Next.js" is auto-detected — no extra config needed.
4. Click Deploy.

No environment variables are required.

## Structure

```
app/
  layout.tsx      root layout, global styles
  page.tsx        page shell + ambient background
  globals.css     tailwind base + small resets
components/
  TikTikColorList.tsx   the interactive list component
```

## Customize

Edit the `INITIAL_COLORS` array in `components/TikTikColorList.tsx` to
change the swatches, names, and hex values.
