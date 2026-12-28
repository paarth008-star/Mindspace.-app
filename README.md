# MINDSPACE

Feed your focus. Grow your world.

MINDSPACE is a gamified digital-wellbeing app combining a virtual companion, an evolving universe, screen-time insights, and interactive focus challenges.

## Stages 1–4 + UsageStats foundation

The current branch contains the Expo and TypeScript architecture, original SVG companion artwork, five-section navigation, and working companion and mission interactions.

Stage 2 adds device-local email accounts, salted password hashing, SecureStore-backed sessions, and SQLite persistence for each user’s progress and settings. Accounts are local to the device; cloud sync is not configured.

Stage 3 adds experience points, blooms, companion levels, and unlockable accessories and universe decorations.

Stage 4 adds a functional focus timer with duration selection, pause/resume, and automatic First focus mission rewards for sessions of at least 25 minutes.

The Stage 5 foundation adds a local Android UsageStats Expo module and an Insights dashboard for permission handling and daily app usage. It requires a development build and user-granted usage access; manual check-ins remain the fallback.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the stack, platform limitations, privacy approach, and roadmap.

## Run locally

```sh
npm install
npm run android
```

## Checks

```sh
npm run typecheck
npm test
npm run lint
```
