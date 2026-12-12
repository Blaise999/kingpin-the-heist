# Technical design — 0.1.2

The DOM shell owns accessible controls and status. PixiJS owns a fixed 1000 × 760 scene scaled by CSS.

## Ownership
- Engine: application, private ticker, start/stop and destruction.
- SceneManager: mounts one scene; removes and disposes it on replacement or shutdown.
- VaultScene: scene graph, reel views and its cancellable visual preview ticker callback.
- Controls: DOM event binding and explicit unsubscribe; stale async callbacks cannot re-enable disposed controls.
- main: asynchronous bootstrap, hot-reload teardown, generation guard and non-bfcache page exit cleanup.
- config: shared logical dimensions and renderer resolution cap.

The current implementation keeps GPU resource ownership local to each scene and does not destroy globally shared textures. Future asset management will define shared texture ownership separately. Dedicated portrait layout and context-loss recovery remain future milestones. No wagering, deposits, prizes or real-money functionality.

Next: asset manifest, loading progress, fallback graphics and error handling.
