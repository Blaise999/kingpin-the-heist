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

