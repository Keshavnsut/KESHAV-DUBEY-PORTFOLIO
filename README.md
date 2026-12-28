# Keshav Dubey | Software Engineering Portfolio

An Astro and Tailwind CSS portfolio adapted from [DevPortfolio by Ryan Fitzgerald](https://github.com/RyanFitzgerald/devportfolio). The original MIT license is included in `LICENSE.md`.

## Development

Install Node.js and run

```sh
npm ci
npm run dev
```

The development URL uses the project base path `/KESHAV-DUBEY-PORTFOLIO/`. To use a different base, set `PAGES_BASE_PATH` before running the command.

## Build and publish

```sh
npm run build
```

The build generates `dist/` and copies the GitHub Pages entry point, favicon, and generated assets into the repository root. Commit the generated `index.html`, `favicon.svg`, and `_astro/` changes along with your source edits. Configure GitHub Pages to publish from `main` and `/(root)`.

## Content

Edit `src/config.ts` to update the biography, projects, skills, experience, education, and profile links.

The competitive programming snapshot uses 268 distinct accepted Codeforces problem IDs and 300 LeetCode solves as of 28 Dec 2026. The combined total may include overlap across platforms. Update the snapshot and counts in `src/config.ts` when needed.

The Survey Hub and Urban Nest repository links follow the supplied résumé and point to the `kunal5556` account. Confirm those links before publishing.
