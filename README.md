# MY FLOW AI — Starter Frontend

This is a mobile-friendly, static frontend starter for MY FLOW AI.

## Deploy target
Designed for GitHub Pages from the repository root:
- `index.html` must remain at the repository root.
- `styles.css` and `app.js` must remain beside `index.html`.
- All local asset paths are relative (`./...`).

## Current status
This is a UI preview only. It does **not** generate AI images or videos, authenticate users, or store projects in the cloud yet. Those capabilities require real provider/backend integrations and security configuration.

## Local preview
Open `index.html` in a browser.

## GitHub Pages
In the repository, open **Settings → Pages**:
1. Under Build and deployment, choose **Deploy from a branch**.
2. Select branch `main` and folder `/ (root)`.
3. Save and wait for the Pages deployment workflow to finish.

Do not put API keys or private credentials in `app.js`, `index.html`, or any frontend file. AI provider calls must go through a secured backend.
