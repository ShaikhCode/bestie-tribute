# BestieVerse 🤍

An interactive, animated website built to celebrate a friendship — funny, chaotic,
wholesome, and entirely non-romantic by design.

# demo -- https://bestie-tribute.vercel.app/

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where to personalize things

- **All copy lives in `constants/data.ts`** — swap in your own inside jokes,
  memories, stats, and quiz questions there. Nothing else needs to change.
- **Images / GIFs / music** — drop real files into `public/images`,
  `public/gifs`, `public/music`, `public/stickers`. Right now every visual slot
  uses an emoji placeholder so the site runs with zero assets; swap the emoji
  in `MemoryGallery`/`Final`/etc. for an `<Image />` or `<audio>` tag once you
  have real files.
- **Colors** — `tailwind.config.ts` under `theme.extend.colors.bestie`.
- **The journey order** — `FLOW` array in `app/page.tsx`.

## Hidden features

| Trigger | Effect |
|---|---|
| Konami code (↑↑↓↓←→←→ B A) | Rainbow mode + cat |
| Click the small 🔘 in the bottom-right corner 20 times | "Bro stop clicking 😂" |
| Click the 🤍 logo top-left 10 times | Unlocks "Friendship Level: ∞" badge |
| `B` / `H` / `M` keys | Bestie shout / virtual hug / random meme toast |
| Shake your phone | Sticker explosion (needs a tap first on iOS to grant motion permission) |

## Signature design element

The **Bestie Passport** strip pinned to the top of every page stamps itself
as the visitor moves through the ten stages of the journey — a keepsake
metaphor instead of a generic progress bar, since this really is a sequence
(a flight through the friendship, from boarding to landing).

## Tech stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
canvas-confetti · Lucide React
