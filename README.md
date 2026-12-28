# Keshav Dubey — Engineering Portfolio

A responsive, dependency-free software engineering portfolio. The home page introduces engineering focus areas. Project cards describe implementation details from the supplied résumé.

## Preview

Open `index.html` in a browser. For a local HTTP preview, run this command from the portfolio folder.

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Customize

- Edit the introduction, background, skills, and contact links in `index.html`.
- Edit project descriptions and links in both `index.html` and the `projects` object in `app.js`.
- Change the design tokens at the top of `styles.css` to adjust colors and typography.

## Competitive programming counts

The 28 Dec 2026 snapshot uses 300 solved problems from the [LeetCode profile](https://leetcode.com/u/Keshav_dubey/) and 268 distinct accepted programming problems from the [Codeforces submissions API](https://codeforces.com/api/user.status?handle=keshav_dubey). The combined figure is their sum and may include overlap between platforms.

To refresh the snapshot, update the counts, peak rating, difficulty breakdown, and date in `index.html`. Adjust the proportional bars in `styles.css` to match the new totals. For Codeforces, count unique problem IDs with an `OK` verdict in the submissions response.

## Publish

Upload the contents of this folder to a static hosting service. For GitHub Pages, place these files in the publishing branch or its configured `docs` folder and select that location in the repository's Pages settings. No build step is required.

The Survey Hub and Urban Nest repository links follow the supplied résumé and point to the `kunal5556` account. Confirm those links before publishing.
