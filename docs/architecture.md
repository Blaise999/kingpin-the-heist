# Technical design — 0.1.5

The DOM shell owns accessible controls and status. PixiJS owns a fixed 1000 × 760 logical scene rendered into a dynamically sized canvas with aspect-preserving stage transforms.

## Ownership
- Engine: application, private ticker, start/stop and destruction.
- SceneManager: mounts one scene; removes and disposes it on replacement or shutdown.
- VaultScene: scene graph, reel views and its cancellable visual preview ticker callback.
- Controls: DOM event binding and explicit unsubscribe; stale async callbacks cannot re-enable disposed controls.
- main: asynchronous bootstrap, hot-reload teardown, generation guard and non-bfcache page exit cleanup.
- config: shared logical dimensions and renderer resolution cap.

## Asset lifetime
The named vault bundle acquires textures via PixiJS Assets. A shared per-URL pool serializes acquire/release operations and reference-counts leases across hot reload. Scenes destroy their own display objects without destroying shared sprite textures. Bootstrap tears down the renderer before releasing bundle leases. A stale or aborted load releases its own leases when the underlying Pixi request settles. Optional texture failure uses procedural graphics; required failures display retry UI. Progress is based on completed manifest entries, not network bytes. The current bundle contains one placeholder SVG. GPU context-loss recovery, atlas and audio support remain future milestones. Final artwork-specific compositions and context-loss recovery remain future milestones. No wagering, deposits, prizes or real-money functionality.

## Responsive rendering
The CSS shell uses a stacked phone/tablet composition, desktop side-by-side composition, and compact landscape layout. Safe-area padding respects display cutouts without disabling browser zoom. ViewportController observes its actual host, batches changes to animation frames, tracks pixel-density changes, and updates renderer size and stage transforms. Resolution is limited to 2x and a target 2.5 million backbuffer pixels (0.5x minimum). Hidden documents stop the ticker; previews retain wall-clock timing and settle on return. Cleanup removes observers and events before the renderer is destroyed. Touch/keyboard controls remain native HTML buttons. Final art-specific portrait composition and physical-device QA are later milestones.

## Application state
AppState is the authoritative lifecycle store. Explicit transitions cover idle, initializing, loading, ready, previewing, failed and disposed. Each initialization attempt has an ID; callbacks from a prior attempt are rejected. Progress is monotonic, previews are mutually exclusive, and disposal is terminal. The DOM controls and loader subscribe to immutable snapshots rather than maintaining separate busy flags. Bootstrap owns resource acquisition and release; state remains independent of PixiJS so transitions are unit-testable. Failed previews or initialization permit a fresh retry. Existing responsive layout and visual-only authored sequences are preserved.

Next: Phase 2, reel visual component refinement.
