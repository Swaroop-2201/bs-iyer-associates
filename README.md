# B. S. Iyer & Associates — Website

A lightweight, responsive law firm website built with HTML, CSS and JavaScript.

## Run locally

Open `index.html` directly in a browser, or start a local static server:

```powershell
cd "d:\EDITH Infographics\BS Iyer\Website"
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Hosting and Git workflow

This is a static website, so it can be hosted by GitHub Pages without a build step.

- `preview` branch: website review and staging changes.
- `main` branch: confirmed production version.
- Pushing to `main` automatically deploys the site through GitHub Actions.
- Before publication, review the preview branch and open a pull request into `main`.
- Do not merge or push production changes until content and legal text are confirmed.

Recommended commands:

```powershell
git checkout -b preview
git add .
git commit -m "Add responsive firm website"
git push -u origin preview

# After approval
git checkout main
git merge preview
git push origin main
```

GitHub Pages is configured to publish the repository root from the `main` branch. Pushes to `main` update the public production site automatically.

## Before publishing

Replace bracketed and clearly labelled placeholders, especially:

- partner names, designations and biographies;
- partner photographs;
- firm logo/crest if final artwork is available;
- email address;
- exact complete legal disclaimer text approved by counsel.

The disclaimer currently uses a standard summary selected for this build. It should be replaced with the firm's final verbatim text and approved before publication.

## Contact behaviour

All primary WhatsApp and call links use `+91 99221 09963`. Google Maps search links open for both Pune office addresses.
