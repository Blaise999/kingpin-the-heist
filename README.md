# KINGPIN — The Heist

An HTML5 graphics and reel-animation portfolio prototype using PixiJS v8 and TypeScript. This is a fictional, non-monetary visual demonstration: no wagering, deposits, prizes, or real-money integration.

## Development

Use Node.js 22.12+ (22.x) and npm 10+.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Cloudflare Pages: build command `npm run build`, output directory `dist`.

## Architecture

- `src/core`: renderer setup and responsive layout
- `src/scenes`: scene composition
- `src/reels`: visual reel components
- `src/services`: deterministic preview fixtures
- `src/ui`: accessible HTML controls
- `public/assets`: future original art, sound and animation assets

## Milestone 01

Renderer, responsive 5×4 reel layout and deterministic animation preview. Artwork, sound, final art direction and browser/device testing are subsequent milestones. No gambling mathematics or payment functionality is included.


## Build verification

GitHub Actions installs dependencies, checks TypeScript and creates the production bundle without deploying it. Use `npm ci` when a lockfile is present. The initial lockfile must be generated and committed after a successful dependency install. See `docs/validation.md` for the release gate.
