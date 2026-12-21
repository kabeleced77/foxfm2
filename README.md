# foxfm2

foxfm2 is a browser extension (Firefox and Chrome) for the browser game
[OFM – Online Fussball Manager](https://www.onlinefussballmanager.de). It adds information and
shortcuts to the OFM web pages so that managing a team is faster and more efficient.

Supported OFM sites:

- `www.onlinefussballmanager.de`
- `server2.onlinefussballmanager.de`
- `en.onlinefootballmanager.com`

## Installation

- **Firefox:** install [foxfm2](https://addons.mozilla.org/de/firefox/addon/foxfm2/) from the
  official Mozilla add-on page.
- **Chrome:** not available yet.
- **From sources:** anyone who wants the very latest version can build the extension themselves,
  see [Build from source](#build-from-source) and
  [Load the built extension](#load-the-built-extension).

## Features

- **Additional table columns** on the team table, the transfer markets (professionals and amateurs)
  and the table of transfer offers: current AWPs, missing AWPs to the next strength, next strength,
  and the actual strength calculated from the AWPs.
- **Transfer prices** in the table of the professional transfer market: average prices of the
  current and the next age / strength, based on imported transfers.
- **Import of the daily player transfers** into a local database (optional, needs a one-time
  permission for notifications).
- **Stadium prices** set comfortably in the side panel (base price plus offset per block).
- **Default selling duration** when offering a player on the transfer market.
- **Configurable XPaths** for the stadium and the transfer market, in case OFM changes its pages.
- **Editable AWP limits** per strength on the settings page.

All settings and imported data are stored locally in the browser (`storage.local` and IndexedDB).
The extension only talks to the OFM servers listed above (to download the daily transfer export);
it does not collect or send any personal data.

## Requirements

- [Node.js](https://nodejs.org) 22 (Vite 8 needs 20.19 or newer, 22.12 or newer is recommended)
- npm (comes with Node.js)
- A POSIX shell (Linux, macOS, WSL or Git Bash). The npm scripts set the environment variable
  `TARGET` in the form `TARGET=firefox ...`.

## Build from source

```sh
npm ci
npm run build-firefox   # Firefox: build in dist/, package foxfm-firefox.xpi
npm run build-chrome    # Chrome:  build in dist/, package foxfm-chrome.zip
```

- The extension itself is the content of the directory `dist/`. The packaged file is created in
  the project root.
- Both targets write to `dist/` (the directory is emptied before each build). Build one target
  at a time.
- The manifest is generated from `src/manifest.json`; name, description and version are taken from
  there and from `package.json`. Keys with the prefix `{{firefox}}.` or `{{chrome}}.` are only
  used for that browser (plugin `vite-plugin-web-extension`).
- Versions of all dependencies are fixed by `package-lock.json`.

### Load the built extension

Build the extension for your browser first (see above), then:

- **Firefox:** open `about:debugging#/runtime/this-firefox`, choose *Load Temporary Add-on…* and
  select `dist/manifest.json`. A temporary add-on is removed when Firefox is closed.
- **Chrome:** open `chrome://extensions`, switch on *Developer mode*, choose *Load unpacked* and
  select the `dist` folder.

### Notes for add-on reviewers (addons.mozilla.org)

The submitted extension is bundled and minified by Vite. To reproduce it from the source archive:

1. Install Node.js 22 and run `npm ci` in the project root.
2. Run `npm run build-firefox`.
3. The resulting `dist/` directory (and `foxfm-firefox.xpi`) corresponds to the submitted package.

No other build tools, code generators or external services are involved.

## Development

```sh
npm run dev           # Chrome, development build with reload
npm run dev-firefox   # Firefox, development build with reload
npm test              # unit tests (Jest)
```

An overview of the code and its conventions is in [ARCHITECTURE.md](ARCHITECTURE.md).
Texts are maintained in `public/_locales/de/messages.json` and `public/_locales/en/messages.json`.
A unit test checks that both files have the same keys.

## Release

Releases are built and uploaded by the GitHub Actions workflow
[`.github/workflows/release.yml`](.github/workflows/release.yml):

1. Set the new `version` in `package.json` (this is the only place for the version number).
2. Commit and push a tag with the same version, e.g. `v1.5.1`.
3. The workflow runs the tests, then builds and uploads the add-on to addons.mozilla.org
   (including the source code archive) and to the Chrome Web Store.

The workflow needs these repository secrets: `AMO_JWT_ISSUER`, `AMO_JWT_SECRET`,
`CWS_PUBLISHER_ID`, `CWS_EXTENSION_ID`, `CWS_CLIENT_ID`, `CWS_CLIENT_SECRET` and
`CWS_REFRESH_TOKEN`.
The first version of a store entry has to be created manually in the respective developer
dashboard.

## Issues

Please report problems and ideas on the
[GitHub issue tracker](https://github.com/kabeleced77/foxfm2/issues).

## License

[Apache License 2.0](LICENSE)
