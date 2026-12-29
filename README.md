# lint-trap

A group chat's best posts of the week, pinned to a corkboard as overexposed polaroids. Reactions turn into die-cut stickers, someone scrawls a note underneath, and a whiteboard keeps track of who's been funny.

![The board: a goose in a hi-vis vest has won the week](docs/board.jpg)

**[See it](https://lint-trap.evansundwick.com)**

Everyone on this board is made up, and so is everything they posted. The real one belongs to some friends and stays with them.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm test
npm run build    # plain files in out/
```

It's a Next.js static export: no server, no database.

## Use your own posts

The site reads one folder. By default that's `demo/board`. Point `BOARD` at another to show something else:

```sh
BOARD=~/my-board npm run build
```

| In the folder | What it is |
| --- | --- |
| `data.json` | Posts that got a reaction, best first, and the standings. `Data` in [`lib/types.ts`](lib/types.ts) is the shape, and [`demo/board/data.json`](demo/board/data.json) is an example. |
| `site.json` | The name, an extra line for the front note, Umami details or `null`, and whether search engines may list it. |
| `notes.json` | What's scrawled on a photo, keyed by the post's `ts`: `{ "say": "…", "alt": "…" }`. Spelled-out words and unanimous votes get a note by themselves; `"say": ""` leaves it blank. |
| `raw/` | The pictures `data.json` names. |
| `emoji/` | Custom emoji, with an `index.json` of `{ "name": { "file": "name.png" } }`. Standard emoji need nothing. |
| `captures/` | Optional. Screenshots of X and Bluesky posts shared as bare links, made by `npm run capture`. |

Getting posts out of your chat is up to you. The build shrinks pictures, strips their metadata and cuts the stickers.

If your board is private, keep its folder out of this repo and put a sign-in in front of wherever you host it.

## Change the made-up one

The posts are in [`demo/posts.mjs`](demo/posts.mjs), the drawings in [`demo/art.mjs`](demo/art.mjs) and [`demo/critters.mjs`](demo/critters.mjs). `npm run draw` redraws `demo/board`. It needs Chrome.

## Deploy

`wrangler.toml` puts `out/` on Cloudflare. Change the address, then run `npm run build && npm run deploy`.
