# Quinn Infinite Scrollable Calendar

Mobile-optimized React + TypeScript app implementing an infinite vertically scrollable calendar with smooth continuous scrolling, dynamic month header, and swipeable journal entry viewer.

Assignment reference: [Quinn Assignment — Infinite Scrollable Calendar](https://www.notion.so/quinnlive/Quinn-Assignment-Infinite-Scrollable-Calendar-22eb0799b5af8098a4bcfabeb24cbdc1?source=copy_link)

## Features
- Infinite vertical scroll through months (past and future) with seamless loading
- Dynamic sticky month header based on visible month area
- Proper month grid (weeks aligned, Monday start)
- Journal entries rendered on their dates; modal allows swipe/keyboard navigation
- Local persistence for mock journals; responsive and fast

## Tech
- React + Vite + TypeScript
- Tailwind (CDN) for styling
- Framer Motion for modal animation and swipe gestures

## Getting Started
1. Install deps:
   - `npm install`
2. Run locally:
   - `npm run dev`
3. Open the printed local URL.

## Deployment
You can deploy on Vercel/Netlify. Build command: `npm run build`. Output directory: `dist`.

## Assumptions & Design Choices
- No prebuilt calendar component; calendar logic is custom.
- Scrolling uses native overflow + IntersectionObserver for header and infinite extension.
- Month list is capped to a sliding window (48 months) to limit memory.
- Tailwind via CDN avoids local PostCSS setup; can be swapped for full Tailwind config.

## Keyboard & Touch
- Left/Right arrows: navigate entries in modal
- Escape: close modal
- Horizontal swipe on modal card: prev/next entry

## Data
Mock data in `src/data/mockJournals.ts` is loaded and persisted to `localStorage`.
