# KINGPIN: The Heist — Art direction v0.3.6

## Creative concept
A luxury crime-thriller editorial showcase: private vault, midnight burgundy, blackened steel, aged brass, champagne highlights. Restrained rather than neon. Objects are photographed like artifacts in a premium watch advertisement. Original identity; no copied studio logos, characters or licensed brand marks.

## Palette and typography
- Obsidian #100d0e: page and negative space.
- Midnight burgundy #3b1725: atmospheric depth, never a full saturated background.
- Antique gold #b8965c: frame, small accents, primary control.
- Champagne #e2c694: high-light metal and display typography.
- Ivory #e7d6b7 and muted bronze #bda68a: readable interface copy.
- The KINGPIN wordmark is seven individually drawn, chamfered glyphs in flat champagne. Its narrow I, open angular G and machined K form a distinctive editorial identity, with no crown, shield, crest, bevel, chrome or stock monogram. The compact initial used in the favicon and seal is derived from that same K, not a second brand concept. The subtitle and metadata use a restrained monospace stack; interface copy uses system sans-serif. No external fonts are required.
- CSS and Pixi colors use semantic tokens and are checked for parity.

## Composition
Desktop: left editorial title, right framed 5 × 4 art display. Phone portrait: centered title, full-width display, vertically stacked controls; no cropping of the 20 tiles. Landscape: compact sidebar, height-constrained presentation; preserve access to settings by allowing vertical scrolling when needed. Safe-area padding and native controls stay in place. Final art must support both aspect ratios and avoid putting important subjects in areas likely to be cropped.

## Asset production specification
| Asset | Target master | Delivery / treatment |
| --- | --- | --- |
| Wordmark | vector SVG | scalable, transparent, no external fonts embedded |
| Vault environment | 2560 × 1440 landscape; 1440 × 2560 portrait composition | original SVG compositions now; raster refinement if needed after visual review |
| Ten decorative symbols | 768 × 768 each | consistent three-quarter camera, centered silhouette, alpha background, no text or logos |
| Two characters | 1536 × 2048 portrait each | transparent cutout, separate source if rigging is needed |
| Frame/UI | vector and layered textures | scalable borders, CSS/SVG for simple elements |

Art lighting: single warm upper-left key, subtle burgundy rim, neutral shadows; distinguish silhouettes at small size. Each symbol should fit a common optical bounding box. No watermarks, no third-party marks, no readable text in generated artwork. Keep source/license records; final runtime files should be compressed and measured, not simply ship full masters. Proposed dimensions are starting targets, subject to device testing.

## Quality gates
Readable captions and controls, contrast targets on solid surfaces, no horizontal overflow at 320 CSS pixels, intact artwork framing, accessible reduced-motion mode. Actual browser and physical-device visual inspection is still required. This document defines direction; the wordmark is implemented; final environment, character artwork and texture packaging are subsequent milestones.

## Wordmark use
Keep the supplied aspect ratio; do not stretch, add a gradient, or outline the glyphs. Use at least 10 units of clear space at the 462 × 120 master scale. At very small sizes use the derived K initial. The assets are original path geometry but have not undergone trademark clearance. Browser QA and visual review remain open.

## Environment implementation
The Midnight Vault is a stylized architectural illustration rather than photorealistic 3D. Blackened steel and restrained brass rings form the vault silhouette, with recessed panels, floor perspective and warm/burgundy pools of light. The 16:9 composition places the door off-center to reserve negative space for the editorial title. The 9:16 composition is separately drawn with a higher centered door. Both are responsive decorative layers with contrast scrims. No image generation or external photography was used; the decision to use editable SVG source instead of the planned WebP is provisional pending visual QA. Character and symbol art are separately tracked below.

## Collectible object study
Ten independently constructed vector illustrations depict assay bars, a steel vault, antique key, stitched-strap watch, faceted wine gemstone, tarnished crown, leather case, dark metal mask, branded seal and engraved metal card. Shared directional lighting and a restrained material palette establish coherence. Each uses a transparent 768 × 768 master. The seal reuses the original K path. The art is stylized and editable rather than photorealistic. No stock assets or generated raster art were imported. Small-size visual QA and runtime texture optimization remain pending.

## Character 01 — The Mastermind
A composed, mature strategist: silver close-cropped hair, charcoal double-breasted wool tailoring, an ivory collar and a small burgundy pocket square. The asymmetric brass jawpiece is an architectural signature rather than a superhero mask. Warm directional light and subtle red rim unify him with the vault palette. His distinct silhouette and expression are intended to read at thumbnail scale; avoid oversized jewelry, firearms, neon effects and generic gangster poses.

The portrait is an AI-assisted original concept directed specifically for this project, not stock photography or a depiction of a named actor. The generated transparent 1086 × 1448 source is delivered at its original dimensions in WebP (206,992 bytes; preserved alpha). This is an intentional deviation from the provisional 1536 × 2048 target. The source was produced as a single painted cutout; separated rigging layers, additional poses and animation are **not** yet available. Full character integration and rigging remain Phase 4/5 tasks. The current web preview places the artwork outside the reel/control region; short landscape layouts omit it to preserve access to controls. Final device visual review is required.

## Character 02 — The Architect
A composed technical strategist with a sculpted dark bob, angular brass glasses, geometric lapel pin and burgundy tailored coat. Her silhouette and palette complement the Mastermind without duplicating his jawpiece. This milestone uses an original hand-authored transparent SVG concept with independent hair, face, neck, body and accessory groups. It is intentionally stylized, not a matching painted raster portrait; a consistent final rendering style remains an art review gate. The groups are not a skeletal rig. Both portraits appear in a two-column editorial gallery outside the reel controls, hidden in short landscape.

## Vault interface — Machined instrument housing
Treat the preview as a precision instrument in the vault: dark brushed steel housing, four countersunk brass fasteners (desktop only), warm bevel around black glass and a recessed instrument deck. The preview button uses three stop brass shading, a bevel shadow and an original cutout play cue. Its hover, pressed, disabled and focus states are intentional. The renderer status includes a small indicator driven by the same lifecycle state as its existing accessible text; color is supplementary. Remove redundant studio-study metadata, the duplicate loader label and decorative title copy. The original identity and symbol art are unchanged.

All interface artwork is directly authored CSS in `src/design/hardware.css`, imported after the primary stylesheet; no raster assets, external references, overlays, extra GPU textures or animations. The bezel's reserved padding and matching loader inset preserve the viewport and controls. Narrow and short landscape layouts reduce trim thickness; forced-colors uses system colors and retains text/state and focus indicators. Actual rendering and device verification remain open.


## Runtime artwork sizing — v0.3.7
The ten collectible vector originals retain their complete 240 × 240 design viewBoxes, every path and gradient. Their intrinsic raster dimensions change from 768 × 768 to 256 × 256, for a 108 logical-pixel sprite at a maximum renderer DPR of 2 and current viewport width cap. The fallback seal retains its 120 × 120 viewBox; its intrinsic dimension increases from 120 to 160 to cover its 76 logical-pixel display size at DPR 2. SVGs remain scalable/editable. The visual composition, in-game symbol sizes, portrait assets, environment and interface artwork are unchanged. No atlas, raster recompression, additional textures or platform-dependent quality switching is introduced. Pixel-level visual and GPU verification remain pending.


## Desktop composition — v0.4.0
On wide desktop screens (1280 × 700 CSS pixels or larger) the existing vault cabinet is the focal object under the single KINGPIN wordmark. Mastermind and Architect stand to its left and right on separate grid tracks, their silhouettes grounded by subtle dark-to-transparent plinth shading and a brass rule. A centered architectural background with a restrained vignette frames the stage, without covering any controls or adding an overlay canvas. At 1050 × 550 or larger but below the wide threshold the brand and two independent portrait cells occupy an editorial column beside the cabinet. Narrow screens retain the brand, presentation, and two-up portrait row; short landscape hides the portraits. Machine width is capped at 760px in the normal desktop layout and 920px in fullscreen; the new stages also account for viewport height. The DOM starts with the heading, then the controls, then individual figures; settings and notices can expand in ordinary flow, with scrolling available. The artwork files and renderer are unchanged; style matching and live visual/device review remain pending.


## Portrait phone composition — v0.4.1
The vault becomes the focal object in portrait layouts up to 767 CSS pixels. The original wordmark uses a compact lockup above it; the cabinet keeps its engraved trim while the bezel thins at 360px or below. The preview action is a full-width 56px minimum-height native button beneath the viewport; utilities and settings use 48px targets. The two existing portraits sit as smaller grounded figures below the cabinet instead of intruding into the interaction area. Four-edge safe-area padding leaves a small gap inside notches and home indicators. No sticky/floating controls, hidden artwork, new textures, or zoom restrictions. The loader uses flex auto margins so a long error message and retry button scroll from the top rather than overflowing a centered grid. Fullscreen preserves normal vertical scrolling and prevents child flex shrink. Expanded settings and larger text remain in flow; physical-device verification is required.

## Compact landscape — v0.4.2
Short landscape places the original compact wordmark above a two-column cabinet: the intact 5 × 4 viewport on the left, native preview and utilities on the right. At 520 CSS pixels or less the cabinet stacks instead. The same layout applies in fullscreen, with safe-area spacing and normal scroll for expanded settings or large text. Existing character omission in short landscape and the renderer resize lifecycle are unchanged. Device visual review remains required.

## Intro — v0.4.3
Use the existing seal, a restrained burgundy light pool and a short opacity reveal of the actual rendered vault. No extra splash screen, timer, looping effect or asset download. Keep native progress and retry visible; disable motion according to system and app preferences.

## Settings — v0.4.4
An in-flow instrument panel with separate display and audio fieldsets, restrained brass rules and a vault dossier. Keep native disclosure and checkboxes, 48px setting rows and reset target, no modal or remote assets. The dossier distinguishes the existing preview from planned playable puzzles.

## Shared stage lighting — v0.4.5
Cabinet and character bases share a restrained brass light pool, keyed to the actual renderer lifecycle. Wide-stage portraits receive inward-facing light pools; the original background, silhouettes, and responsive placement remain unchanged. Lighting is static per state, not an animation, and disappears in forced colors. No extra assets or GPU scene. Visual matching remains subject to browser review.
