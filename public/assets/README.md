# Asset pipeline

The initial vault bundle loads an original placeholder SVG from placeholders/emblem.svg. If it is unavailable, ReelView uses its procedural vector emblem instead. This is not final art.

Declare texture IDs, URLs and required/optional flags in src/assets/manifest.ts. Keep runtime asset paths relative to Vite BASE_URL. Future original assets go in backgrounds/, symbols/, characters/, animations/, audio/ and fonts/. Record source and usage rights for each imported asset. Texture atlas, audio and Spine loaders will be added when those formats enter the project.
