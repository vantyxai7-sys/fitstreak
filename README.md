# FitStreak Pulse

A lightweight, student-friendly activity tracker. It focuses on activity journaling and personal consistency—not body measurements, calorie targets or competition.

## Run locally
1. Download the repository or ZIP.
2. Open `index.html` in a modern browser.
3. Your activity data is stored locally in that browser.

For PWA/offline caching, serve the folder over HTTP/HTTPS (for example: `python -m http.server 8000` then open `http://localhost:8000`). Service workers do not install from `file://`.

## Features
- Responsive dashboard for phone, tablet and desktop
- Activity logging, edit and delete
- History search, category filter and sorting
- Weekly chart, active days and activity streak
- Editable weekly goal and milestone badges
- Quick timer with 5/15/25-minute presets
- CSV export, light/dark theme
- Local-first browser storage; no login, backend, API key or external libraries
- PWA manifest and service worker for hosted offline shell

## Deploy with GitHub Pages
This repository is configured for GitHub Pages via the `.github/workflows/pages.yml` workflow. On the first deployment, open **Settings → Pages** and ensure the source is **GitHub Actions** if GitHub has not enabled it automatically. The workflow publishes the repository root.

## Privacy and limitations
Data stays in localStorage on the current browser/device; it does not sync between devices. Export CSV before clearing browser data. Timer completion does not automatically create a log entry. This is an activity journal, not medical advice or a training prescription.
