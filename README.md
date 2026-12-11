# gale-plugins

Official and curated community plugin registry for [Gale](https://github.com/YangQi0408/gale).

- `main`: `registry.json`, `packages/<id>/` (`gale.json` + `index.mjs`), `scripts/dist.mjs`, `scripts/tagged.mjs`, GitHub Actions.
- `dist`: `index.json`, `registry.json`, `tagged.json`, `files/<id>/*` (mirrored byte-for-byte via jsDelivr: `https://cdn.jsdelivr.net/gh/YangQi0408/gale-plugins@dist/index.json`).

## Publishing a plugin

1. **One-click installable (recommended)**: Open a PR adding `packages/<id>/` (`gale.json` + `index.mjs`) and an entry in `registry.json`. Merging to `main` automatically rebuilds the `dist` branch with SHA-256 / SHA-512 hashes.
2. **Self-hosted discovery**: Add the `gale-plugin` GitHub topic to your repository; `tagged.yml` refreshes `tagged.json` every 30 minutes.
