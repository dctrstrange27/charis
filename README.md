# Charis on the Go

**Live site: https://dctrstrange27.github.io/charis/**

Website for Charis on the Go, an acoustic worship busking ministry from GSM Bagong Silang Church, Caloocan North. _Charis_ is Greek for grace.

Built with Vite, React, TypeScript, TanStack Router and Tailwind CSS, using [Bun](https://bun.sh).

## Run it

```sh
bun install
bun run dev        # http://localhost:4200
bun run precheck   # format, lint, typecheck, test and build
```

## Update the content

Edit the JSON files in `src/content/data/`:

| File              | What it holds                                                |
| ----------------- | ------------------------------------------------------------ |
| `songs.json`      | The song list. `kind` is `w` worship, `f` feel-good, `o` OPM |
| `upcoming.json`   | Café sets coming up: `{ "when", "where", "time" }`           |
| `played.json`     | Places we've played, in the same shape                       |
| `drive-thru.json` | Prayer Drive Thru stops, in the same shape                   |
| `friends.json`    | The C4 friends at the table in About us                      |

Contact details and the church link are in `src/content/site.ts`. To show a church photo, put it in `public/` and set `churchPhoto` there.

## How the code is laid out

Imports flow one way, and ESLint enforces it:

```
src/app           entry point, routes, global styles
src/features      page sections: hero, story, about, cafés, songs, booking, drive-thru...
src/shared/ui     buttons, layout pieces, icons
src/shared/utils  booking message, storage, small helpers
src/content       the site's data and types
```

`prototype/index.html` is the original single-file page the app was ported from.

## Deploy

Every push to `main` builds the site and publishes it with GitHub Pages (`.github/workflows/deploy.yml`). One-time setup in the repository: **Settings → Pages → Source: GitHub Actions**.
