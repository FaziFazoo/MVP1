# AeroLingo — Aerospace Fundamentals

A Duolingo-style, single-page course in foundational aerospace engineering. Built with React, Vite, TypeScript and Tailwind CSS. No backend, no accounts: XP, hearts, streaks and lesson completion are stored in `localStorage`.

## What's inside

- **2 units · 6 lessons** on a winding, Duolingo-style learning path with locked / active / completed nodes.
- **Three card types per lesson**: concept cards with KaTeX math, multiple-choice knowledge checks, and interactive physics labs.
- **Unit 1 labs** — an airfoil bench (angle of attack, airspeed, lift/drag arrows, live C<sub>L</sub>–α curve with a stall region) and a standard-atmosphere explorer.
- **Unit 2 labs** — a venturi / Mach explorer with area ratio, airspeed, altitude, streamlines and live static pressure.
- **Gamification** — 5 hearts with a refill modal, daily streak, XP (+10 per correct exercise, +20 per lesson), level progress and a results screen.
- Fully responsive from phone to desktop, keyboard-accessible controls, and progress saved locally.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Deploy to GitHub Pages

The repository ships with `.github/workflows/deploy.yml`, which builds and publishes the app on every push to `main`.

1. Create a new GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
4. The site is published at `https://<user>.github.io/<repo>/`.

`vite.config.ts` uses `base: './'`, so the same build works from a project subpath, a custom domain, or a local file server without changes.

### First-time push

```bash
git init -b main
git add .
git commit -m "AeroLingo: aerospace fundamentals MVP"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Or, with the GitHub CLI:

```bash
gh auth login
gh repo create <repo> --public --source=. --remote=origin --push
```

## Project layout

```
src/
  components/        HUD, hero, learning path, lesson player, cards, simulators, diagrams
  data/curriculum.ts All units, lessons, cards and simulator targets
  lib/physics.ts     Atmosphere, airfoil and venturi models + target checks
  lib/progress.ts    localStorage persistence, reducer, streaks and XP
  types.ts           Shared types
```

## Notes on the physics

The models are deliberately simple and tuned for teaching:

- Standard atmosphere up to 20 km (troposphere lapse rate, then isothermal layer).
- Airfoil C<sub>L</sub> rises linearly to 15°, then rolls off smoothly (stall), with parabolic drag.
- Incompressible Bernoulli venturi with a visible warning when the pressure drop exceeds the model's valid range.

They are accurate enough to make the trade-offs tangible, not for engineering analysis.
