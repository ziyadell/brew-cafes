<div align="center">

<img src="src/app/icon.svg" width="88" alt="BREW icon: the Arabic letter ب with a coffee bean for its dot" />

# برو · BREW

**أفضل مقاهي مدينتك في مكان واحد**
The top-rated specialty cafés in your Saudi city, in one place.

[**brwnmkn.online**](https://www.brwnmkn.online) · Built for the Namakkin AI Hackathon 2026

<br />

<img src="docs/brew.gif" width="760" alt="BREW on a laptop and a phone: the brand, ranked café cards, the coffee journey and the same experience on every screen" />

</div>

<br />

## The problem

Café reviews in Saudi Arabia are scattered across apps, lists and accounts, and every one of them says something different. You end up not knowing which rating to trust, and the café that deserves the trip gets lost in between.

## What BREW does

BREW collects published ratings and turns them into one fair, ranked list per city.

- **Pick your city.** Ten cities, from Riyadh to Jazan, each with its top-rated specialty cafés.
- **Near me.** Location is requested only when you press the button, sent once to the server and never stored. Without it, BREW falls back to the nearest city.
- **Rating and map.** Every card shows the score out of 10, stars, the number of reviews behind it, and one tap to open the café in Google Maps.

## Fair ranking

A café rated 9.6 by ten people should not automatically beat one rated 9.3 by a thousand. BREW ranks by a **Bayesian weighted score**: every rating is pulled towards the city average until enough people have rated it.

```
weighted = (reviews × score + 20 × city_average) / (reviews + 20)
```

The few-reviews café moves towards the average; the well-loved one keeps its place. See [`src/lib/ranking.ts`](src/lib/ranking.ts).

## Screens

<p align="center">
  <img src="docs/screen-01.jpg" width="100%" alt="BREW on a laptop and a phone" />
</p>

<p align="center">
  <img src="docs/screen-02.jpg" width="49%" alt="Ranked café cards on a laptop" />
  <img src="docs/screen-03.jpg" width="49%" alt="BREW on three phones" />
</p>

The site is fully right-to-left, written in Gulf Arabic, and tested from a folded Galaxy Fold (280px) to 2560px desktops, at 60fps scroll on phones, tablets and laptops.

## Built with

| | |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling and motion | Tailwind CSS, GSAP ScrollTrigger |
| Data | Hand-compiled café list with a source for every score; Google Places API (New) for «near me», server-side only |
| Analytics | Vercel Web Analytics, Microsoft Clarity |
| Type | Thmanyah Sans |

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

**Fonts.** Thmanyah Sans is licensed and is not included in this repository. Download it from [thmanyah.com](https://thmanyah.com) and put the `.otf` files in `public/fonts/`. Without them the site falls back to IBM Plex Sans Arabic.

**Environment.** Copy `.env.example` to `.env.local`. `GOOGLE_PLACES_API_KEY` is optional and only used by the server route behind «near me». Restrict the key to Places API (New). Keys never reach the browser and `.env` files are ignored by git.

## Project structure

```
src/
  app/            layout, page, API routes (nearby search, photo proxy)
  components/
    hero/         bean hero, scroll-driven coffee journey
    discover/     city picker, near me, café cards, route line
    ui/           brand lockup, rating, icons
  data/           cafés, ratings and their sources, photo credits
  lib/            ranking, cities, Places client, store
```

## Data and credits

- **Ratings** are copied as published, with a link to the source for every café. Data snapshot: 7 December 2026.
- **Café photos** come from Google Maps and from the cafés' own public pages. Each is shown with its credit and hotlinked rather than copied. A café with no photo shows its name as a typographic sign.
- **Journey photos and bean cut-outs** are from Unsplash, each photographer credited on screen and in [`src/components/hero/photos.ts`](src/components/hero/photos.ts).

## Author

Designed and built by **Ziyad Jammah**.

[LinkedIn](https://www.linkedin.com/in/ziyad-jammah-008a28263) · [X](https://x.com/ziyadles) · [GitHub](https://github.com/ziyadell)
