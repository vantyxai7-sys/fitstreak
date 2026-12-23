# FitStreak Pulse

A responsive, student-friendly activity journal designed around personal consistency rather than body measurements, calorie targets or competition.

## Features
- Responsive dashboard and mobile bottom navigation
- Activity logging with edit and delete
- Search, category filter and sortable history
- Weekly activity chart, weekly minutes, active days and streak
- Adjustable weekly activity goal and milestones
- Accurate pause/resume/reset timer with 5, 15 and 25 minute presets
- CSV export and local browser storage
- Light and dark themes, keyboard focus states and reduced-motion support
- PWA manifest and versioned service-worker cache with offline fallback
- Automated repository smoke tests before deployment

## Run locally
Open `index.html` in a browser. For PWA installation and offline caching, serve this folder over HTTP/HTTPS. For example, with Python installed run `python -m http.server 8000`, then open `http://localhost:8000`.

## Deploy
The GitHub Actions workflow validates the site before deployment. One-time repository setup is required: open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow then deploys automatically on every push to `main`. See [deployment workflow](.github/workflows/pages.yml).

## Privacy and limitations
Activity data is stored in localStorage in the current browser profile. It is not uploaded to a server and does not sync across devices. Export your CSV before clearing browser data. This is a personal activity journal, not medical advice or a prescribed training plan.
