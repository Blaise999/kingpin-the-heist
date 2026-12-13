# Technical design — 0.3.3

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

## Visual grid
ReelGrid owns five masked ReelViews, the frame, column wells and validated display updates. ReelView owns five reusable SymbolTiles (four visible rows plus one buffer) and moves one strip container rather than repositioning each tile. SymbolTile updates its graphic and label only when the symbol ID changes; it provides ten distinct original vector placeholders and uses the optional loaded seal emblem when available. Display geometry and authored fixture validation are pure modules with unit coverage. Shared textures remain bundle-owned. The existing non-monetary preview behavior, reduced motion and responsive layout are retained. Final artwork remains pending.

## Continuous visual motion
Each column samples a finite authored strip from the previous frame through decorative intermediate symbols to the destination frame. Overlapping windows and one masked buffer tile support continuous motion. The final frame is exact. Eased elapsed-time motion, staggered completion and reduced-motion support are implemented; the ticker skips completed columns and is removed on completion or disposal. No wagers or rewards.

## Visual motion profile
The motion profile integrates a smoothstep velocity ramp over the first 22% of duration, constant cruise over 48%, and a smooth deceleration over the final 30%. Its distance is normalized by the area under the velocity curve (0.74). All columns use the same nominal cruise rate of one cell per 110 ms; longer authored strips finish later. Six through ten cell travel distances give approximately 892–1486 ms durations. Motion is based on absolute elapsed time rather than frame count, has no intentional overshoot, and aligns to the authored destination. Reduced-motion and responsive scene scaling remain unchanged. These are provisional animation-design values, not measured device performance.

## Symbol presentation lifecycle
Each tile applies a neutral hidden, stationary, moving or settling pose independently of its symbol identity. The art group is separate from the fixed plate and caption, preserving geometry. A 120 ms smooth opacity normalization follows each column's motion; the existing scene ticker drives it, with no per-symbol timers. Reduced motion bypasses this transition. Hidden pooled tiles reset their visual pose. The emblem sprite can accept a replacement shared texture or revert to vector art; the caller must retain the asset lease until all referencing tiles are disposed or updated. No symbol-dependent rewards, celebration or financial behavior is present. Final artwork and advanced animation remain future milestones.

## Editorial showcase
A frozen, three-chapter storyboard supplies explicitly authored decorative display compositions. ShowcasePlayer owns the chapter cursor and last completed frame. It prepares one finite presentation at a time and commits the cursor only on completion; a cancelled or failed presentation does not advance. The scene renders timed column samples, restores the last completed frame after failure, and removes the ticker when disposed. Reduced-motion presentation applies the chapter composition immediately. No random selection, wagering, scoring, prizes, or financial behavior. Existing fixtures remain as test utilities. The storyboard and orchestration are separate from the Pixi scene.

## Presentation controls
Native buttons, a disclosure-based settings panel and checkboxes support keyboard and touch without custom key interception. The preference store validates and persists only two booleans, with safe in-memory fallback. System reduced-motion always wins; enabling reduced motion during an active chapter immediately applies the authored destination and completes that presentation. Fullscreen is exposed only where the standard browser API is supported; failures are reported, and no fullscreen simulation or forced orientation is used. Muted preference defaults to true and is reserved for the later audio phase; there is no playback yet. Existing viewport resizing adapts to fullscreen and settings expansion.

## Read-only showcase service
ShowcaseSource defines the asynchronous chapter contract. The default transport returns local authored editorial data; it does not contact a server. Responses are validated and copied into frozen structures. The player permits only one pending or active chapter, commits its cursor on completion, and leaves the cursor unchanged on failure or cancellation. Scene-owned abort signals prevent stale responses from mutating disposed scenes. Existing retry and reduced-motion handling remain in place. The transport interface allows later integration with a read-only content source without altering rendering. No payment, account, random outcome or reward endpoints exist.

## Design system
Semantic CSS tokens and Pixi RGB colors share a tested palette. Existing layout, settings, and authored preview behavior are retained. The art-direction document specifies provisional palette, typography, compositions and asset targets; imagery and final wordmark remain pending. Contrast tests apply to selected solid color pairs, not rendered screenshots.

## Brand identity
The primary mark consists of seven custom SVG path glyphs, with a derived K initial for the favicon and transparent seal. HTML uses the Vite base URL for the primary wordmark, favicon and loader seal. Pixi's optional emblem texture uses the same brand seal. No font loading or external artwork dependencies are introduced. The primary heading retains alternative text, and the loader mark is decorative. Responsive styles retain the aspect ratio.

## Environment layer
A responsive picture selects a standalone portrait or landscape architectural SVG. The fixed, pointer-transparent DOM layer is behind the shell; contrast scrims preserve the editorial interface, and forced-colors mode suppresses the illustration. This avoids a second Pixi texture and leaves canvas geometry, loading, preferences and playback unchanged. Existing body gradients provide a fallback if the decorative asset cannot load. Asset sizing and actual rendered contrast require browser QA.

## Decorative artwork
The optional local symbol textures are bundle-owned. An artwork lookup passes through the scene, grid and reel to each pooled tile. The existing sprite swaps textures on identity changes; procedural fallbacks remain. A 108-unit art area preserves the caption region. Atlas optimization and browser QA remain pending.

Next: v0.3.4 mastermind character artwork.
