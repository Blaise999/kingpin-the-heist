# Asset pipeline

The initial vault bundle loads an original placeholder SVG from placeholders/emblem.svg. If it is unavailable, ReelView uses its procedural vector emblem instead. This is not final art.

Declare texture IDs, URLs and required/optional flags in src/assets/manifest.ts. Keep runtime asset paths relative to Vite BASE_URL. Future original assets go in backgrounds/, symbols/, characters/, animations/, audio/ and fonts/. Record source and usage rights for each imported asset. Texture atlas, audio and Spine loaders will be added when those formats enter the project.

## Brand v0.3.1
The runtime wordmark, favicon and transparent seal share the original hand-constructed K glyph. They are authored SVG paths, not font outlines taken from a third-party typeface. The vault manifest now references brand/seal.svg. The old emblem remains only as historical placeholder source. All three SVG assets are original project assets; no remote resources or third-party artwork are embedded.

## Environment v0.3.2
Two original, self-contained architectural SVG compositions (landscape and portrait) are rendered by a responsive HTML picture. They use authored geometry, gradients and a small repeat pattern rather than external photography or generated raster artwork. No network dependency, SVG filters or animated background. The CSS gradient remains the fallback; the Pixi canvas is unchanged. Final raster refinement and optimization are optional later art work, not delivered here.

## Collectible artwork v0.3.3
Ten original editable transparent SVG masters in symbols/. No third-party assets or remote resources. The seal incorporates the original K. Runtime textures remain bundle-owned, and procedural fallbacks remain available. The v0.3.7 intrinsic raster sizing is described below; atlas optimization is future work.

## Character artwork v0.3.4
`characters/mastermind.webp`: AI-assisted original portrait concept generated with bespoke project art direction. 1086 × 1448, transparent WebP, 206,992 bytes, full source aspect and dimensions. SHA-256: `72685322aad57c82be8577fa50e097ba484599041fb8b7367ec7e2177301bc79`. No external runtime request, third-party stock or named likeness was intended. The generated PNG is the concept source; the WebP is the repository runtime asset. It is a single cutout, not a layered animation rig. Use in HTML outside Pixi until Phase 4 character integration.

## Character artwork v0.3.5
`characters/architect.svg`: original editable vector concept, transparent 1086 × 1448 display dimensions, 540 × 720 viewBox. Separate named groups for body, neck, face, hair and accessories; no external resources. Not a rig or photorealistic portrait. Final style matching and visual review pending.

## Interface artwork v0.3.6
The machined housing, metal fasteners, bezel, control surface and play cue are CSS artwork in `src/design/hardware.css`, not raster textures. They are local, resolution-independent and do not add Pixi textures. All existing controls remain native and the established canvas aspect ratio is unchanged.


## Asset budgets v0.3.7
Ten collectible SVGs: 256 × 256 intrinsic dimensions, 240 × 240 design viewBox; 8 KiB file budget each. Shared fallback seal: 160 × 160 intrinsic dimensions, unchanged 120 × 120 viewBox. The eleven textures have a nominal base-level RGBA8 footprint of 2,723,840 bytes (2.60 MiB), down from 23,650,560 bytes (22.56 MiB), an estimated 88.5% reduction for those sources. This is dimension-based arithmetic, not actual GPU residency, total renderer memory, decode time or transfer savings; allocation, resolution, mipmaps, framebuffers, text caches and browser overhead are not measured. Revisit sizing if the viewport or resolution cap grows.

The full shipped image set has a 320 KiB on-disk budget; each architectural background has a 16 KiB budget, and the transparent Mastermind WebP has a 300 KiB cap. Portraits remain lazy-decoded DOM images, backgrounds use the responsive picture, and only the seal and symbols enter the Pixi asset bundle. Asset-budget tests run in the existing CI test suite. No artwork paths/gradients, dependencies, gameplay or deployment changed.
