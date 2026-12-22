# SHIVA/DEV — Shivakalaiarasan's Portfolio

A device-responsive portfolio built with **HTML, CSS and vanilla JavaScript**, with layouts for compact phones, large phones, tablets, laptops and desktops. It has no framework, package manager, server process or build output.

## Deploy to Render (recommended)

This repository includes `render.yaml` for Render Blueprint deployment.

1. Push the **contents of this folder** to the root of a GitHub repository.
2. In Render, choose **New → Blueprint**.
3. Connect the GitHub repository containing `render.yaml`.
4. Review the `shiva-dev-portfolio` static site and click **Apply**.
5. Render publishes the root directory (`.`). The homepage is `index.html`.

### If creating a Static Site manually

Use these settings:

| Setting | Value |
|---|---|
| Service type | Static Site |
| Branch | `main` (or your repository's default branch) |
| Root Directory | Leave blank |
| Build Command | `echo "No build required"` |
| Publish Directory | `.` |

Do not select Web Service; this is a static HTML/CSS/JS website.

## Run locally

Open `index.html` in a browser, or use VS Code with the Live Server extension.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js
├── favicon.svg
├── render.yaml
├── README.md
└── assets/
    ├── shiva-portrait.webp
    └── resume-preview.webp
```

## Before making the site public

- Confirm that the email address and phone number in the contact section are intended to be public.
- Confirm all resume details and dates.
- Add verified GitHub and LinkedIn profile URLs if you want them displayed.
- The current resume is an image preview, not a downloadable PDF.
- Google Fonts are loaded from Google Fonts; system fallbacks are included.

## Notes

- No environment variables are required.
- No install command or build step is required.
- All local asset paths are relative, so they work from the site root on Render.
- Render automatically redeploys when changes are pushed to the connected Git branch.
