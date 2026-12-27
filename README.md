# Kayal

A one-page site for a saree house. Kayal (கயல்) is Tamil for the carp, and an old compliment for beautiful eyes, so gold fish swim through the silk from the first screen to the last.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`. It is plain static files, so any host will serve it.

`npm test` builds the site, opens it in Chromium on a desktop and a phone size, and uses every control. It needs Playwright once: `npm i -D playwright && npx playwright install chromium`.

## What moves

| Section | What happens |
| --- | --- |
| Opening | The name is stitched, a red silk falls over it, then lifts off the page |
| First screen | Eight silks. Picking one folds the new cloth over the old, and the model changes along the same fold. Gold fish follow the pointer |
| Ribbon of words | Wobbles with the speed of the scroll |
| Moments | Silk curtains part on six occasions |
| The whole look | Eight women in a line. Step close to any of the six pieces |
| Six yards | One full saree unrolls as you scroll |
| Ribbon | Ten portraits on one bent 3D ribbon |
| Sarees | Twenty-four cards on an arc, with filters |
| The rail | Clothes swing on real hangers. Take one off to see its back |
| Films | Five short films, and a full-screen story view |
| Bridal | Each lamp lights a dark temple and brings in a bride |
| Loom | Choose three silks and watch the saree being woven |
| Last screen | The name is embroidered into the cloth |

There is also a needle and thread that follows the mouse, a thread along the top that shows how far you have read, and a fish that carries what you buy to the bag. People who ask their device for less motion get the finished pictures without the movement.

## Change it

| To change | Edit |
| --- | --- |
| The name | `src/data/brand.js` for the text, `src/data/logo.js` for the drawn letters |
| Prices, names, looks, films | `src/data/catalogue.js` |
| Silk colours and motifs | `src/data/silks.js` |
| Photos | Replace the file of the same name in `public/art/` |
| Films | Replace the `.mp4` and its `.webp` poster in `public/films/` |

## Before you sell with it

- Names, prices and sizes are samples.
- The bag remembers its contents in the browser, but checkout is not connected to a payment service.
- The women, clothes and films were generated with Kling AI. Replace the product pictures with photos of your real stock.

The idea of the page follows [aruvi-saree](https://github.com/alagappan567/aruvi-saree). None of its code, photos or logo are used here.
