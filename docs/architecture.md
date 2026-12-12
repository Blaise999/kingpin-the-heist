# Technical design — 0.1.3

The DOM shell owns accessible controls and status. PixiJS owns a fixed 1000 × 760 scene scaled by CSS.

## Ownership
- Engine: application, private ticker, start/stop and destruction.
- SceneManager: mounts one scene; removes and disposes it on replacement or shutdown.
- VaultScene: scene graph, reel views and its cancellable visual preview ticker callback.
- Controls: DOM event binding and explicit unsubscribe; stale async callbacks cannot re-enable disposed controls.
- main: asynchronous bootstrap, hot-reload teardown, generation guard and non-bfcache page exit cleanup.
- config: shared logical dimensions and renderer resolution cap.

## Asset lifetime
The named vault bundle acquires textures via PixiJS Assets. A shared per-URL pool serializes acquire/release operations and reference-counts leases across hot reload. Scenes destroy their own display objects without destroying shared sprite textures. Bootstrap tears down the renderer before releasing bundle leases. A stale or aborted load releases its own leases when the underlying Pixi request settles. Optional texture failure uses procedural graphics; required failures display retry UI. Progress is based on completed manifest entries, not network bytes. The current bundle contains one placeholder SVG. GPU context-loss recovery, atlas and audio support remain future milestones. Dedicated portrait layout and context-loss recovery remain future milestones. No wagering, deposits, prizes or real-money functionality.

Next: responsive viewport and device management.
