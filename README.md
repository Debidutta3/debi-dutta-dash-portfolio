# Debi Dutta Dash — Portfolio

A responsive, dark editorial portfolio built as a lightweight static website. It includes a homepage and a dedicated Projects page with category filters. No framework, build step, or package installation is required.

## Preview locally

Open `site/index.html` in a browser. For a local web server, run this from the project folder:

```bash
python -m http.server 8000 --directory site
```

Then visit `http://localhost:8000`.

## Deploy on GitHub Pages

1. Create a new GitHub repository for the portfolio.
2. Upload/push the contents of this project to the repository, keeping the `site` and `.github` folders in the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions** as the source.
5. Push to the `main` branch. The included workflow publishes the `site/` folder automatically.
6. Your public URL will appear in **Settings → Pages** after the workflow succeeds.

## Deploy on Vercel

1. Import the GitHub repository at https://vercel.com/new.
2. Set the **Root Directory** to `site`.
3. Choose **Other** as the framework preset. Leave the build command and output directory empty; this is a static HTML site.
4. Deploy. Subsequent pushes to the connected branch will redeploy the site.

## Updating the portfolio

Most profile content is centralised in `site/data.js`:

- `profile` — email, social links, publication, education.
- `certificates` — certificate names and public URLs.
- `skillGroups` — skill categories and technologies.
- `projects` — project titles, descriptions, technologies, metrics, and repository/demo links. Add another object to the `projects` array to add a project; the homepage preview and Projects archive use the same data.

Edit `site/index.html` for homepage section copy and `site/styles.css` for design changes. Save, commit and push the edits; your host will publish the updates.

## Content notes

- The profile photograph has intentionally not been added yet, as requested.
- The Conformer-based language identification work is marked as private research; no source-code link is shown.
- CGPA is not displayed anywhere.
- Certificate links open the Google Drive files in a new tab. Set the Drive sharing permission to allow viewers with the link to access them.
- Google Fonts are loaded remotely, with system sans-serif fallbacks if unavailable.
