# LeetNudge

A local-first DSA practice dashboard built with React, Vite, and Tailwind CSS, plus a Manifest V3 browser extension that tracks accepted LeetCode submissions in local browser storage.

**Live site:** https://shivamraghuvanshi2006.github.io/LeetNudge/

## What works

- **Landing and dashboard UI:** topic/roadmap views, problem sheets, focus/Pomodoro components, progress and XP stores, settings, and 3D/particle visuals.
- **Local accounts:** a display-name profile stored in `localStorage`; there is no backend.
- **Demo admin view:** a clearly labelled, local-only demo panel populated with sample data. It has no authentication and no server connection.
- **Practice tracker extension (`extension/`):** on `leetcode.com`, detects an "Accepted" submission result, stores the problem once per browser (repeat accepts update the attempt count and timestamp), and provides a focus timer with a real typing-speed counter. Export the tracked list as CSV from the dashboard.
- **GitHub Pages deployment:** builds the Vite app and publishes `dist/`.

## Honest limitations

- The web app's users, leaderboards, arena opponents, and progress displays are **local demo/sample data**. They are not connected to a backend or other players.
- The project does not include a production AI service or payment system.
- The admin panel is a UI demo, not a secured console. Do not deploy it as a real admin system without adding server-side authentication and authorization.

## Tech stack

- React 18, Vite 5, Tailwind CSS
- React Three Fiber / Drei, Framer Motion, GSAP
- Browser Extension Manifest V3 (plain JavaScript, no build step)

## Run locally

Requires **Node.js 22**, matching the version used by CI.

```bash
npm ci
npm run dev
```

## Test and build

```bash
npm test
npm run build
npm run preview
```

`npm test` runs Node's built-in test runner against the extension logic, credential scan, workflow checks, and extension manifest checks. CI runs the same tests and build on pushes and pull requests.

## Browser extension

1. Open `chrome://extensions` (or the equivalent page in a Chromium browser) and enable Developer mode.
2. Choose **Load unpacked** and select the `extension/` directory.
3. Visit LeetCode and submit an accepted solution. Tracked problems appear in the extension dashboard, stored in `chrome.storage.local`.

The extension requests only the `storage` permission and access to `leetcode.com`. It sends no data anywhere. Actual DOM selectors on LeetCode may change; verify against the live site before distribution.

## Repository layout

```text
src/                  React app, views, sample data, and local stores
extension/            Manifest V3 extension source
tests/                Node test suite
public/               Static assets
.github/workflows/    CI and GitHub Pages deployment
```

## License

MIT
