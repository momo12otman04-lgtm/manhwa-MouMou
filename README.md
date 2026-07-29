# MouMou Manga

MouMou Manga is a lightweight web manga reader inspired by Tachiyomi's extension-first workflow. The app is designed as a static JavaScript application with independent source extensions that can expose manga metadata, search results, and chapter pages.

## Features

- Arabic RTL interface for browsing manga and manhwa.
- Extension registry that lists installed sources and merges popular titles.
- Per-extension search, so each source can implement its own discovery logic.
- Demo reader panel with chapter and page placeholders.
- Two bundled demo extensions:
  - `arabic-manhwa`: Arabic fantasy, action, drama, and school manhwa samples.
  - `world-manga`: English international manga samples.

## Project structure

```text
src/
  main.js                         # UI rendering and app interactions
  styles.css                      # Responsive RTL styling
  extensions/
    extension-contract.js         # Shared extension helpers and documented contract
    registry.js                   # Installed extension registry
    arabic-manhwa.js              # Arabic demo extension
    world-manga.js                # International demo extension
tests/
  extension-registry.test.js      # Node assertions for extension behavior
```

## Extension contract

An extension exports a default object with:

- `manifest`: source metadata such as `id`, `name`, `language`, and `version`.
- `popular()`: returns popular manga entries.
- `search(query)`: returns manga entries matching a query.
- `chapters(mangaId)`: returns chapters and placeholder pages for a manga.

Add a new source by creating a file under `src/extensions/` and registering it in `src/extensions/registry.js`.

## Run locally

```bash
npm install
npm start
```

## Test

```bash
npm test
```
