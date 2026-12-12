## Plugin Submission

- **Plugin ID**: `my-plugin`
- **Kind**: `middleware` / `provider`
- **Version**: `0.1.0`
- **Source Repo**: https://github.com/...

### Checklist
- [ ] Files placed under `packages/<plugin-id>/` (`gale.json` + `index.mjs` or single `.middleware.js`)
- [ ] Entry added to `registry.json` with bilingual `summary.en` and `summary.zh`
- [ ] Tested locally in Gale (`gale-desktop` or `gale plugin`)
- [ ] No hardcoded secrets or unexpected outbound network calls
