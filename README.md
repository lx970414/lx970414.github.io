# Xiang Li (李享) — Academic Homepage

Live site: **https://lx970414.github.io/**

Zero-build, minimalist static academic homepage for GitHub Pages, with automated daily Google Scholar citation syncing via GitHub Actions.

## Quick Maintenance

Almost all site content lives in a single structured file: **[`data/site-data.js`](data/site-data.js)**.

- **Add a new paper**: Append an entry to `SITE_DATA.publications` in `data/site-data.js`. Year grouping, first-author / co-first-author counters, author name highlighting, and BibTeX drawers update automatically.
- **Update News / Education / Honors / Service**: Edit the corresponding arrays in `data/site-data.js`.
- **Replace avatar photo**: Overwrite `images/Li_Xiang.png` (or update `SITE_DATA.profile.avatar`).
- **Optional live MapMyVisitors widget**: Register a free globe widget at [mapmyvisitors.com](https://mapmyvisitors.com/) and paste its script URL into `SITE_DATA.visitors.mapMyVisitorsScript`; leaving it empty renders the built-in interactive 3D globe.

## Local Preview

```bash
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/` in your browser.

## Deployment

Push to the `main` branch (`git push origin main`). Because `.nojekyll` is present, GitHub Pages serves the static files directly with no build step. The existing `.github/workflows/google_scholar_crawler.yaml` workflow continues syncing citation counts to the `google-scholar-stats` branch daily.
