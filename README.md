# LeetNudge

LeetNudge is a React/Vite project for organising coding practice and presenting DSA learning progress through dashboards, revision tools, gamified activities, and a browser-extension interface.

The repository includes a web application and a Chrome-compatible extension source. It also contains local demo data and interactive UI components.

## Implemented areas

- DSA problem organisation and roadmap views
- Dashboard, revision, reward, settings, and arena interfaces
- Pomodoro-style study components
- Browser-extension popup and content scripts
- Local sample users and game progression stores
- Vite build and static GitHub Pages deployment

## Tech stack

- React 18
- Vite
- Tailwind CSS
- React Three Fiber and Drei
- Frustum Motion and GSAP
- JavaScript and browser extension APIs

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The generated `dist/` directory is suitable for static hosting.

## Repository layout

```text
src/components/    React interface components and views
src/data/          Problem sheets and sample content
src/utils/         Local state and progression stores
extension/         Browser-extension source
public/            Static assets
.github/workflows/ Pages deployment workflow
```

## Browser extension

Load `extension/` as an unpacked extension in Chromium-based browsers from the Extensions developer-mode page. Extension behavior should be tested directly against a local or deployed LeetCode page before distribution.

## Live site

https://shivamraghuvanshi2006.github.io/LeetNudge/

## Notes

This repository contains demonstration and interface code. External AI, account, payment, or platform integrations should not be assumed to be production-ready unless their configuration and implementation are verified in the source.
