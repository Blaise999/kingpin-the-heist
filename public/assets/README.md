# Asset pipeline

The initial vault bundle loads an original placeholder SVG from placeholders/emblem.svg. If it is unavailable, ReelView uses its procedural vector emblem instead. This is not final art.

Declare texture IDs, URLs and required/optional flags in src/assets/manifest.ts. Keep runtime asset paths relative to Vite BASE_URL. Future original assets go in backgrounds/, symbols/, characters/, animations/, audio/ and fonts/. Record source and usage rights for each imported asset. Texture atlas, audio and Spine loaders will be added when those formats enter the project.

## Brand v0.3.1
The runtime wordmark, favicon and transparent seal share the original hand-constructed K glyph. They are authored SVG paths, not font outlines taken from a third-party typeface. The vault manifest now references brand/seal.svg. The old emblem remains only as historical placeholder source. All three SVG assets are original project assets; no remote resources or third-party artwork are embedded.

## Environment v0.3.2
Two original, self-contained architectural SVG compositions (landscape and portrait) are rendered by a responsive HTML picture. They use authored geometry, gradients and a small repeat pattern rather than external photography or generated raster artwork. No network dependency, SVG filters or animated background. The CSS gradient remains the fallback; the Pixi canvas is unchanged. Final raster refinement and optimization are optional later art work, not delivered here.

## Collectible artwork v0.3.3
Ten original editable transparent SVG masters in symbols/. No third-party assets or remote resources. The seal incorporates the original K. Runtime textures remain bundle-owned, and procedural fallbacks remain available. Atlas optimization is future work.
