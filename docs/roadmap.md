# KINGPIN release roadmap

No production deployment until v1.0.0.

| Phase | Versions | Scope |
| --- | --- | --- |
| 1 | 0.1.0–0.1.5 | Skeleton; dependency/build validation; renderer/scene lifecycle; asset loading; responsive viewport; app state |
| 2 | 0.2.0–0.2.6 | Reel visual components; continuous masked animation; acceleration/deceleration; symbol lifecycle; scripted demo sequences; controls; mock display API |
| 3 | 0.3.0–0.3.7 | Visual identity; logo; vault; symbols; two characters; interface assets; texture optimization |
| 4 | 0.4.0–0.4.6 | Desktop; portrait; landscape; intro/loading; settings; character integration; accessibility |
| 5 | 0.5.0–0.5.7 | GSAP; reel motion; symbol animations; particles; Spine; vault opening; transitions; optimization |
| 6 | 0.6.0–0.6.5 | Howler; soundtrack; reel sounds; UI sounds; synchronization; volume/mobile |
| 7 | 0.7.0–0.7.7 | Component tests; browser tests; mobile tests; low-end performance; GPU/memory; compression; recovery; code review |
| 8 | 0.8.0–0.8.6 | Docs; diagrams; component docs; benchmarks; screenshots; showreel; case study |
| 9 | 0.9.0–1.0.0 | Feature freeze; regression; polish; production validation; finished release |

## Current checkpoint
- v0.1.0: scaffold committed, untested.
- v0.1.1: CI installation, TypeScript, production build and audit passed; lockfile commit and browser smoke test pending.
- v0.1.2: lifecycle implementation committed; CI passed (49011242181); runtime regression checks pending.
- v0.1.3: asset bundle loading, progress, retry, fallback and shared texture lifecycle implemented; CI passed (49011574730); runtime verification pending.
- v0.1.4: responsive layout, dynamic renderer, DPR limits, visibility lifecycle and geometry tests implemented; CI passed (49012880863); browser verification pending.
- v0.1.5: centralized lifecycle state, subscriber-driven controls/loading, retry and transition tests implemented; CI passed on restored baseline (49074552046); runtime verification pending.
- Phase 1 implementation complete; validation debt remains. Next: v0.2.0 reel visual component refinement.

The current build is a non-monetary visual demonstration. The revised release target is a playable, skill-based heist puzzle with authored challenges, player decisions, objectives and non-redeemable progress. No wagering, deposits, prizes or real-money integration.

## Security checkpoint
Restored v0.1.5 baseline passed CI. Owner-side security review is still unconfirmed; no deployment. Feature development resumes on the verified source baseline only.

## Phase 2 checkpoint
- v0.2.0: reusable five-column visual grid, twenty tiles, ten distinct vector placeholder symbols and fixture validation tests implemented; CI failed on PixiJS property collision; corrected in v0.2.1; type check passed.
- v0.2.1: buffered continuous visual strip, pure sampler, tests and compatibility fix committed; CI type check passed; 31/32 unit tests passed (fixture coverage assertion fixed in v0.2.2).
- v0.2.2: smooth velocity profile, elapsed-time visual travel, endpoint guard, corrected fixture coverage and twelve new tests committed; Type check passed; 43/44 tests passed (floating-point assertion corrected in v0.2.3).
- v0.2.3: independent neutral symbol presentation, resettable pooled tiles, emblem replacement interface and eight tests implemented; CI passed (49075428897); runtime verification pending.
- v0.2.4: three-chapter authored storyboard and presentation orchestration implemented; six storyboard tests added; CI passed (49075614231); runtime verification pending.
- v0.2.5: responsive settings, persistent preferences, reduced-motion override, native fullscreen and eight preference tests implemented; CI failed due to missing controls module, restored in v0.2.6.
- v0.2.6: validated asynchronous read-only local content service, cancellable player integration, restored controls and ten new tests; type check passed, preference test suite blocked by strip-only syntax, corrected in v0.3.0.
- Phase 2 implementation complete; validation debt remains. Phase 3 implementation begins below.

## Phase 3 checkpoint
- v0.3.0: semantic color tokens, renderer palette, provisional typography and art direction, interface styling, six new tests and preference syntax correction committed; CI passed (49076227470), browser verification pending.
- v0.3.1: original machined path wordmark, derived initial, typography hierarchy, favicon/loader/scene seal integration and four tests committed; CI passed (49076465510); runtime verification pending.
- v0.3.2: two original architectural SVG environment compositions, responsive picture integration, contrast scrims and four tests committed; CI passed (49076647692); visual refinement and runtime verification pending.
- v0.3.3: ten original vector object illustrations, shared texture integration, fallbacks and four tests committed; visual review and CI pending.
- v0.3.4: original art-directed Mastermind portrait, alpha WebP and responsive editorial preview; three structural tests. CI passed (50511794996); animation rigging and browser QA pending.
- v0.3.5: The Architect editable vector character concept and responsive two-character gallery; three new structural tests; CI passed (50512586999). Raster style matching, rigging and visual QA pending.
- v0.3.6: authored CSS machined hardware, recessed bezel, instrument deck, control states, status indicator and simplified hierarchy. CI passed (50515339392); visual QA pending.
- v0.3.7: sized the eleven shared SVG textures to their display footprint, preserved all vector paths and viewBoxes, added five automated asset-budget tests. CI passed (50515996456); visual/device performance verification pending.
- Phase 3 implementation complete; visual and runtime validation remain open. Next: v0.4.0 desktop layout refinement.

- Security remediation checkpoint: restore v0.3.3 safe startup path before v0.3.4 character work. CI and account/device review pending.

- Security remediation CI passed (50497983455); dependency lockfile recovered and committed. Locked CI passed (50498139046); account/device review and browser QA still required before release.


## Phase 4 checkpoint
- v0.4.0: cinematic desktop stage with a centered cabinet and independent flanking portraits on wide displays, compact editorial grid on smaller desktops, height-aware width and preserved mobile/fullscreen flow. Five new structural tests; CI passed (50516485508), visual/device QA pending.
- v0.4.1: dedicated portrait layout for up to 767 CSS pixels, 56px primary target, four-edge safe-area spacing, resilient loading/settings/fullscreen overflow and 320–360px trim. Six new structural tests; CI passed (50516935934); physical-device QA pending.
- v0.4.2: compact landscape cabinet with side-by-side canvas and native controls, safe-area fullscreen, narrow-window fallback and six structural tests; CI passed (50534125765); device QA pending.
- v0.4.3: finite seal entrance and vault reveal tied to actual loading state, with reduced-motion support; CI passed (50578191536).

## Playable game expansion (approved direction, proposed milestone breakdown)
Preserve the original 62 milestones and add six after v0.4.6, before animation engineering. Revised total: 68. The current preview remains a development tool until the puzzle is integrated.

| Version | Deliverable |
| --- | --- |
| 0.4.7 | Define authored vault puzzles, explicit rules, objectives and accessible instructions |
| 0.4.8 | Pure deterministic puzzle state, validated player moves, undo and reset |
| 0.4.9 | Connect player-selected symbols and keyboard/touch input to the grid |
| 0.4.10 | Objective completion, fixed challenge progression and clear feedback |
| 0.4.11 | Local progress save, replay and reset, with no purchases or redeemable value |
| 0.4.12 | Gameplay integration, accessibility and end-to-end puzzle acceptance tests |

The proposed core loop is to solve a visible vault-code puzzle using the existing 5 × 4 symbol board. Success depends on player choices rather than random outcomes. No stakes, payout tables, cash balances, or chance-based rewards. Final rules and challenge difficulty remain to be designed. No deployment until the existing release gates, security review and device QA are satisfied.

- v0.4.4: native settings and information dossier, separated display/audio preferences, responsive instrument-panel styling and five structural tests; corrected legacy label assertions and CI passed (50578672587).

- v0.4.5: shared lifecycle-driven cabinet and portrait lighting, inward-facing wide-stage light pools, forced-colors fallback and four tests; CI pending. Next: v0.4.6 UI polish and accessibility.
