# KINGPIN: The Heist — Art direction v0.3.0

## Creative concept
A luxury crime-thriller editorial showcase: private vault, midnight burgundy, blackened steel, aged brass, champagne highlights. Restrained rather than neon. Objects are photographed like artifacts in a premium watch advertisement. Original identity; no copied studio logos, characters or licensed brand marks.

## Palette and typography
- Obsidian #100d0e: page and negative space.
- Midnight burgundy #3b1725: atmospheric depth, never a full saturated background.
- Antique gold #b8965c: frame, small accents, primary control.
- Champagne #e2c694: high-light metal and display typography.
- Ivory #e7d6b7 and muted bronze #bda68a: readable interface copy.
- Georgia and Arial are temporary offline-safe font stacks; final wordmark/type selection is v0.3.1.
- CSS and Pixi colors use semantic tokens and are checked for parity.

## Composition
Desktop: left editorial title, right framed 5 × 4 art display. Phone portrait: centered title, full-width display, vertically stacked controls; no cropping of the 20 tiles. Landscape: compact sidebar, height-constrained presentation; preserve access to settings by allowing vertical scrolling when needed. Safe-area padding and native controls stay in place. Final art must support both aspect ratios and avoid putting important subjects in areas likely to be cropped.

## Asset production specification
| Asset | Target master | Delivery / treatment |
| --- | --- | --- |
| Wordmark | vector SVG | scalable, transparent, no external fonts embedded |
| Vault environment | 2560 × 1440 landscape; 1440 × 2560 portrait composition | compressed WebP, separate foreground if needed |
| Ten decorative symbols | 768 × 768 each | consistent three-quarter camera, centered silhouette, alpha background, no text or logos |
| Two characters | 1536 × 2048 portrait each | transparent cutout, separate source if rigging is needed |
| Frame/UI | vector and layered textures | scalable borders, CSS/SVG for simple elements |

Art lighting: single warm upper-left key, subtle burgundy rim, neutral shadows; distinguish silhouettes at small size. Each symbol should fit a common optical bounding box. No watermarks, no third-party marks, no readable text in generated artwork. Keep source/license records; final runtime files should be compressed and measured, not simply ship full masters. Proposed dimensions are starting targets, subject to device testing.

## Quality gates
Readable captions and controls, contrast targets on solid surfaces, no horizontal overflow at 320 CSS pixels, intact artwork framing, accessible reduced-motion mode. Actual browser and physical-device visual inspection is still required. This document defines direction; final logo, artwork and texture packaging are subsequent milestones.
