# v0.1.1 — Build validation gate

Status: verification pending. This revision pins direct dependency versions, sets a Node.js 22.x baseline and adds CI. Local npm registry access was unavailable (DNS EAI_AGAIN), so no local install or successful compilation is claimed.

## Acceptance criteria
- Clean install with Node 22.
- Commit the generated package-lock.json and confirm npm ci works.
- TypeScript check passes without errors.
- Vite production bundle exists in dist/.
- High-severity dependency audit passes or findings are reviewed and resolved.
- Browser smoke test: renderer initializes, preview works repeatedly, reduced-motion mode works, no console errors.
- No deployment during development.

Next: v0.1.2 only after the build gate is satisfied. Browser and device compatibility beyond the smoke test remains a later milestone.
