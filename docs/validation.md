# v0.1.1 — Build validation gate

Status: CI run 49010648571 completed successfully for v0.1.1 (install, TypeScript, production build, output verification, dependency audit). Downloaded artifact 16631513870 contains a lockfile and build output. The lockfile is not yet committed. Local Chromium navigation was blocked by environment policy, so browser smoke testing remains unverified.

## Acceptance criteria
- Clean install with Node 22.
- Commit the generated package-lock.json and confirm npm ci works.
- TypeScript check passes without errors.
- Vite production bundle exists in dist/.
- High-severity dependency audit passes or findings are reviewed and resolved.
- Browser smoke test: renderer initializes, preview works repeatedly, reduced-motion mode works, no console errors.
- No deployment during development.

v0.1.2 implementation proceeds following the successful CI build; lockfile and browser smoke test remain open gates. No production release until these checks pass.

## v0.1.2 lifecycle regression checks (pending)
- Repeated previews and reduced-motion mode.
- Dispose during a running preview; verify the ticker callback is removed and pending promise settles.
- Hot reload: exactly one canvas and one active control binding.
- Non-bfcache navigation releases renderer; bfcache navigation preserves it.
- Scene replacement disposes old scene before mounting another.


## v0.1.3 asset loading regression checks (pending)
- Prior v0.1.2 CI run 49011242181 completed successfully.
- Cold load shows progress, then enables preview with texture-backed emblem.
- Missing optional SVG uses vector fallback and preview remains available.
- Required load or renderer failure shows retry; retry must not duplicate canvas or event handlers.
- Dispose during asset load; stale request must release its lease on settlement.
- Verify multiple leases for one URL and release/reacquire ordering during hot reload.
- Verify asset URLs with a non-root Vite base path.
- v0.1.3 CI run 49011574730 passed; browser checks pending. Lockfile still not committed.

## v0.1.4 responsive regression checks (pending)
- Run viewport unit tests and build in CI.
- Check 320×568, 390×844, 430×932 portrait; 667×375 and 844×390 landscape; 768×1024 tablet; 1366×768 and 1920×1080 desktop.
- Ensure no horizontal overflow, controls reachable, loader usable, reel symbols remain legible, canvas never clipped or distorted.
- Rotate during preview; resize desktop window; change DPR; hide/restore tab; retry after renderer failure.
- Check iOS Safari safe areas and Android Chrome touch behavior on physical devices.
- Unit tests validate geometric fit and pixel budget for representative host sizes, not actual browser rendering. No release or deployment.

## v0.1.5 state management
- v0.1.4 CI run 49012880863 passed, including viewport unit tests and production build.
- State transition tests added for ordered boot, duplicate preview rejection, retry, stale events, monotonic progress, terminal disposal, subscription cleanup and preview recovery.
- v0.1.5 CI pending; browser smoke tests and lockfile commit remain outstanding.
- Runtime: verify loader, retry, control state and disposal on phone and desktop, including failed asset load and navigation during preview. No deployment.

## Security checkpoint
Unexpected executable additions were observed at the branch head and the corresponding CI run failed type checking. The working tree is restored to the previously recorded v0.1.5 source baseline, with checkout credential persistence disabled. A new clean CI result and owner-side account/device security review are required before advancing. Do not execute or deploy the suspect revision. Historical commits are retained for investigation.

## v0.2.0 visual component checkpoint
- Restored baseline CI run 49074552046 passed installation, type check, unit tests, production build and audit. This confirms compilation, not account/device integrity.
- Added eight tests for fixture validity, geometry and deterministic display data. New CI pending.
- Browser checks: 20 tiles visible; each icon distinct; optional emblem fallback; no clipped labels; repeat preview; reduced motion; resize during preview; correct resource cleanup.
- Historical suspicious code remains in Git history; owner-side credential/device review is not confirmed. Do not run old revisions or deploy until reviewed. Lockfile and physical browser tests remain outstanding.

## v0.2.1 continuous visual motion
- v0.2.0 CI 49074724929 failed because SymbolTile.label collided with PixiJS Container.label. Renamed private field to caption; new CI pending.
- Eight strip-motion tests added. Browser checks pending: continuous movement, exact final frame, repeated preview, resizing/orientation, reduced motion and cleanup. Lockfile and owner-side security review outstanding. No deployment.

## v0.2.2 motion profile
- v0.2.1 CI run 49075072215: TypeScript passed (caption collision fixed); 31 of 32 tests passed. The failure incorrectly required all ten symbols in one authored frame. Corrected the test to inspect the full fixture cycle without changing the fixture data.
- Added twelve motion-profile tests for bounds, monotonicity, velocity ramp, cruise, braking, continuity, staggered timing, elapsed-time sampling, invalid values, exact alignment and endpoint precision. New CI pending.
- Runtime checks: verify motion on iOS/Android and desktop, reduced motion, rotation, tab hide/restore, repeat preview and no clipping/artifact at boundaries. Actual FPS unmeasured. Lockfile and owner-side security review remain outstanding. No deployment.

## v0.2.3 symbol lifecycle
- v0.2.2 CI run 49075239001 passed type checking and 43/44 tests. The elapsed-time comparison differed by 1e-16 because equivalent timestamps were computed through different floating-point operations. The test now uses 1e-12 tolerance; animation implementation unchanged.
- Added eight presentation-pose unit tests. New CI pending. Browser integration checks pending: all 20 tiles restore baseline appearance, hidden buffer never leaks, repeated previews, optional emblem replacement, no shared texture destruction, reduced motion, resize and teardown.
- Account/device review and committed dependency lockfile remain outstanding. No deployment.

## v0.2.4 editorial showcase
- v0.2.3 CI run 49075428897 passed. The prior numerical test fix is verified.
- Added six pure storyboard tests: frame validity, chapter uniqueness, sequence order, input validation, immutability and symbol coverage. CI for the new revision is pending.
- Player orchestration is not yet covered by browser integration tests. Verify three repeated chapter changes, wraparound, cancellation/failure recovery, reduced motion and resize/dispose on phone and desktop.
- Account/device security review, dependency lockfile and browser verification remain outstanding. No deployment.

## v0.2.5 presentation controls
- v0.2.4 CI was in progress when checked. No success claimed yet.
- Added eight preference tests covering defaults, validation, OS override, storage failure, persistence and reset/subscriptions.
- New CI and browser checks pending: keyboard focus, touch target layout, settings disclosure, OS preference changes and mid-presentation reduced motion, storage denial, fullscreen enter/exit and unsupported devices. Audio preference is stored only; audio playback is not implemented.
- Browser/physical-device tests, lockfile and owner security review remain outstanding. No deployment.

## v0.2.6 service layer
- v0.2.4 CI run 49075614231 passed. v0.2.5 CI run 49075768128 failed because src/ui/controls.ts was omitted from its commit tree. Restored the exact previous control implementation.
- Added ten tests covering typed payloads, immutability, invalid data, cancellation, failures, exclusive requests, cursor integrity and final alignment. New CI pending.
- Runtime checks: disposal during request, retry, preferences, fullscreen, reduced motion, mobile and desktop rendering. Lockfile and owner-side security review remain open. No deployment.

## v0.3.0 design system
- v0.2.6 CI run 49076031205 passed type checking, but Node strip-only mode rejected the PreferenceStore constructor parameter property. Replaced it with an explicit field and assignment without changing behavior. All other 68 tests passed; the eight preference tests did not run in that revision.
- Added six design-system tests for token parity, solid color contrast and RGB validity. Total expected tests: 82. New CI pending.
- Verify typography, contrast over actual background, settings and safe areas on phone/desktop; final artwork and device QA remain pending. Dependency lockfile and owner security review remain open. No deployment.

## v0.3.1 brand identity
- v0.3.0 CI run 49076227470 completed successfully.
- Added four asset integration tests for path count, no external resources, shared initial and references. Latest CI pending.
- Verify small-size legibility, wordmark aspect ratio, loader layout, seal texture fallback, favicon behavior and base-path routing in browsers. Trademark clearance, lockfile, device QA and owner security review remain outstanding. No deployment.

## v0.3.2 environment
- v0.3.1 CI run 49076465510 passed.
- Four new structural tests cover master dimensions, local SVG dependencies, source size, responsive references and layer separation. New CI pending.
- Verify portrait and landscape framing, image failure fallback, actual text contrast, fullscreen behavior, scrolling and device performance. No browser rendering or photorealism verification performed. Lockfile and owner security review remain outstanding. No deployment.

## v0.3.3 object art
- v0.3.2 CI 49076647692 passed.
- Four structural tests cover symbol completeness, master dimensions, local dependencies and lookup integration. New CI pending.
- Check alpha edges, small-size readability, texture loading/fallback, caption clearance, repeated previews and mobile memory in browsers. Final raster refinement, atlas optimization, lockfile and owner security review remain open. No deployment.


## Security remediation checkpoint — v0.3.3
- Static inspection found unexpected obfuscated executable code in `init` and appended to `src/main.ts`. Both payloads were removed without execution; development and build scripts were restored to their v0.3.2 forms, and the unrelated dotenv/node-fetch dependencies were removed.
- CI now runs startup integrity tests before dependency installation and disables dependency lifecycle scripts. This is a targeted integrity check, not a comprehensive malware scan.
- Validation remains pending for the cleaned revision. Account/device and credential review, dependency lockfile, browser QA, and release approval remain open. Do not run historical contaminated revisions or deploy.

- Remediation CI run 50497983455 passed startup checks, install, TypeScript, unit tests, production build, output and high-severity dependency audit. Lockfile recovered from artifact 17313846693; ZIP SHA-256 matched the artifact digest. CI now requires npm ci with scripts disabled; new run pending. Account/device review and browser QA remain unverified.

## v0.3.4 Mastermind portrait
- Locked install baseline CI run 50498139046 passed. The restored startup and locked dependency safeguards are unchanged; only the project version in package and lock metadata changes.
- Three structural tests check WebP validity, dimensions/alpha, size budget and placement outside the rendering/control section. New CI pending.
- Confirm portrait edge quality and readability against the dark backdrop at actual mobile and desktop sizes, portrait ordering, compact-landscape control access, loading and failed-image behavior. The static cutout is not rigged. Browser/physical-device checks and owner-side account/device review are still required; no deployment.

## v0.3.5 Architect concept
- v0.3.4 CI run 50511794996 passed. Three new structural tests cover the vector, gallery references and responsive CSS. New CI pending.
- Verify both portraits on actual desktop and portrait phones, caption wrapping, compact landscape, failed image behavior and visual consistency. Vector/raster style matching and character rigging remain open. Owner-side security review remains unconfirmed. No deployment.

## v0.3.6 Machined interface
- v0.3.5 CI run 50512586999 passed. New structural tests check local CSS art, layer/inset alignment, native accessibility and lifecycle synchronization, compact layout and unchanged lock versions. New CI pending.
- Verify control focus and state contrast against rendered gradients, loader/viewport alignment during resize, fullscreen, forced colors, 320px portrait and compact landscape. No visual browser verification or GPU benchmark yet. Character style matching, rigging and owner-side security review remain open. No deployment.


## v0.3.7 Texture and image budgets
- v0.3.6 CI 50515339392 passed. Reduced collectible intrinsic dimensions to 256, increased fallback seal to 160, and centralized display sizing. All original image geometry, gradients, viewBoxes, portrait bytes and background art remain intact.
- Five new structural budget tests cover exact runtime source dimensions, 3 MiB nominal base-level RGBA8 bundle ceiling, 2× display headroom with current viewport caps, 320 KiB shipped image ceiling, 16 KiB per background and separation from the GPU manifest. Expected source footprint: 2.60 MiB vs 22.56 MiB previously; this is not measured GPU usage or network/fps improvement. New CI pending.
- Device validation: inspect fine engraved details and alpha edges at DPR 1 and 2, fullscreen, compact portrait/landscape; verify optional fallback sealing and repeated retry/disposal; profile renderer memory and actual frame times. Atlas, dynamic resolution benchmarking, character style matching and owner-side account/device review remain open. No deployment.


## v0.4.0 Desktop composition
- v0.3.7 CI 50515996456 passed. Added a dedicated, local composition stylesheet and replaced the nested gallery with independent semantic figure siblings. Five new structural tests and updated portrait integration checks. New CI pending.
- Review at 1050×550, 1280×700, 1366×768, 1440×900 and large desktop with DPR 1/2: compare title legibility, portrait proportions and spacing, reel area, visible controls, footer and page scrolling. Check keyboard order, opened settings height, retry/loading, fullscreen, 320px portrait and short landscape. Browser/physical-device visual testing and measured performance are outstanding; account/device security review remains open. No deployment.


## v0.4.1 Portrait phone composition
- v0.4.0 CI 50516485508 passed. Added isolated portrait CSS loaded after hardware/composition; existing art, renderer, controls, viewport ratio and dependency versions unchanged. Six new structural tests cover portrait breakpoint isolation, four-edge safe areas and zoom, mobile grid/compact trim, native control target heights, retry overflow, and fullscreen scroll. New CI pending.
- On actual devices, check 320×568, 360×640, 375×667, 390×844 and 430×932, notched and non-notched, browser chrome expanded/collapsed, increased text size and pinch zoom. Check status wrapping, Preview/Retry targets, focused controls, settings expansion/reset, view aspect and fullscreen entry/exit. Rotate while loading and previewing. No real-device or browser rendering validation was performed in this milestone; account/device security review remains open. No deployment.

## v0.4.2 Landscape composition
- v0.4.1 CI 50516935934 passed. Six new structural tests cover scoped layout, control separation, safe areas, narrow-window fallback, scroll and existing resize lifecycle. New CI pending.
- Verify 568×320, 667×375, 844×390, 932×430 and narrow landscape windows on devices. Rotate during loading and preview, open settings, retry errors, enter/exit fullscreen, check canvas aspect ratio and touch targets. No actual browser/device test performed; owner security review remains open. No deployment.

## v0.4.3 Intro and roadmap revision
- v0.4.2 CI 50534125765 passed. Corrected package and lock metadata left at 0.4.1. Intro uses finite CSS animations with no fake progress or readiness delay; the same reveal state is retained during preview. System and app reduced-motion settings disable animation. New CI pending.
- Verify slow and instant loads, failed initialization and retry, changing reduced motion during loading/reveal, repeated previews, fullscreen and rotation. Browser/device visual checks and account security review remain open. No deployment.

## v0.4.4 Settings and information
- v0.4.3 CI 50578191536 passed. Preserved preference schema and native disclosure/fullscreen behavior; grouped controls with accessible descriptions and truthful current-mode information. Five new structural tests. New CI pending.
- Check keyboard focus, disclosure, system motion override, preference reset and storage failures, 320px portrait, short landscape, forced colors and fullscreen scrolling on real devices. Audio is not implemented; the mute preference is stored only. Security review and visual QA remain open. No deployment.

### v0.4.4 regression repair
CI 50578441242 passed startup integrity, install and typecheck but failed three legacy assertions expecting the old Settings label (137 passed, 3 failed). Updated the assertions to verify the new exact native disclosure label, and made the release consistency test version-independent. No runtime changes. Revalidation pending.

## v0.4.5 Stage integration
- Corrective v0.4.4 CI 50578672587 passed. Added four tests for stage state binding, cleanup, missing host and local static styling. New CI pending.
- Verify portrait/cabinet lighting alignment against existing environment art on desktop and portrait, preview/retry states, forced colors and short landscape. No new assets or renderer changes. Visual/device QA and owner security review remain outstanding; no deployment.

### v0.4.5 regression repair
CI 50578767603 passed startup integrity, install and typecheck but the stage stylesheet assertion matched the redundant object-position declaration. Removed the redundant declaration (base stylesheet already supplies the same value), preserving the existing test and rendering. Revalidation pending.
