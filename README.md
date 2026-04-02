# Pareto Day 3 Summary — Cloudflare Pages Version

Static site version of the Pareto Bootcamp Day 3 summary page.

## Files

- `index.html` — main page
- `styles.css` — styles
- `script.js` — view toggle + PDF/DOC/copy actions

## Recommended deployment setup for Cloudflare Pages

Use this as a static HTML project.

### Build settings

- **Production branch:** `main`
- **Build command:** `exit 0`
- **Build output directory:** `/`

## Git workflow

```bash
git init
git remote add origin https://github.com/<your-gh-username>/<repository-name>
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

## Cloudflare Pages workflow

1. Open **Workers & Pages** in Cloudflare.
2. Create a new application.
3. Select **Pages**.
4. Choose **Import an existing Git repository**.
5. Select the GitHub repository.
6. Set the build configuration above.
7. Deploy.

## Notes

- Keep `index.html` at the top level.
- The site is static and client-side only.
- PDF export uses a CDN library with a print fallback.
- DOC export creates a `.doc` file from the active preview content.
- You can edit the HTML, CSS, and JS directly in GitHub or through Codex.
