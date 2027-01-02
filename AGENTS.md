# Agent Development Guide

This file defines the required workflow for all agents developing in `alexboden/globe`.

## 1. Core Rules

1. **Always develop in a dedicated Git worktree.** Never edit files directly in the primary repository checkout or commit directly to `main`.
2. **One branch and worktree per task.** Base every branch on the latest `origin/main`.
3. **Always open a Pull Request when work is ready for review.** Do not stop at uncommitted changes, local commits, or an un-PR'd branch, and do not wait to be asked — as soon as your changes are verified and ready for review, push your branch and open a PR targeting `main`.
4. **Never push to `main` or merge your own PR.** All changes must go through a Pull Request for review.
5. **Include screenshots in every PR** that affects UI, layout, styling, themes, modals, HUDs, or 3D globe rendering.
6. **Verify everything before opening a PR.** Typecheck, build, and all test suites must pass cleanly.

---

## 2. Worktree & Branch Workflow

Create worktrees **outside** the main repository directory (for example, in `../globe-worktrees/<slug>`) so Vite, TypeScript, and Vitest never scan nested checkouts.

```bash
# 1. Fetch latest main
git fetch origin main

# 2. Create a branch + worktree from origin/main
# Use prefixes: feat/, fix/, refactor/, perf/, docs/, chore/
git worktree add -b feat/<short-slug> ../globe-worktrees/<short-slug> origin/main

# 3. Work exclusively inside the worktree
cd ../globe-worktrees/<short-slug>
npm ci
```

### Worktree Hygiene
- Use a unique dev/preview port per worktree (e.g., `npm run dev -- --port 5174` or `--port 0`) so parallel agents do not collide on port `5173`.
- Keep your worktree around while the PR is open so you can address review comments on the same branch.
- Once the PR is merged (or closed), clean up:
  ```bash
  git worktree remove ../globe-worktrees/<short-slug>
  ```

---

## 3. Repository Overview & Commands

- **Stack:** React 18, TypeScript, Vite 6, Three.js, `d3-geo` / `topojson-client` / `world-atlas`, Vitest (`node` + `happy-dom` projects).
- **Layout:**
  - `src/App.tsx` — top-level app state and mode orchestration
  - `src/components/` — HUDs, modals, UI controls, and component tests (`*.test.tsx`)
  - `src/globe/` — Three.js globe renderer (`GlobeEngine.ts`, `GlobeCanvas.tsx`, `geoData.ts`, `sphericalMesh.ts`)
  - `src/game/` — game modes, daily challenge, borders, SRS, themes, preferences, records, backup
  - `src/hooks/` — session hooks and hook tests
  - `src/data/` — country, capital, water body, and facts datasets
  - `src/styles/` — `app.css`, `themes.css`
  - `tests/` — core and performance test suites (`scripts/run-tests.mjs`)
  - `.agents/skills/` — repo-local skills for Three.js, shaders, React, Vite, Vitest, and UI/UX

### Required Checks Before Opening a PR

Run these from inside your worktree:

```bash
npm test            # Vitest unit (node) + hooks/components (happy-dom) suites
npm run build       # TypeScript check (tsc -b) + Vite production build
npm run test:perf   # Core & performance tests via scripts/run-tests.mjs (requires dist/ from build)
```

Add or update tests alongside your changes (`src/**/*.test.ts` for node unit tests; `src/hooks/**/*.test.ts` and `src/components/**/*.test.tsx` for DOM/React tests).

---

## 4. Capturing & Embedding PR Screenshots

Every PR with visual or interactive changes **must** have screenshots attached for review. (For strictly non-visual changes such as internal refactors or test-only updates, explicitly write `N/A — non-visual change` in the Screenshots section.)

### Automatic PR Screenshots (GitHub Actions — Default)
Whenever a PR targeting `main` is opened or updated, the **PR Screenshots** workflow (`.github/workflows/pr-screenshots.yml`) automatically:
1. Builds both the PR branch (**After**) and `main` (**Before**).
2. Runs `scripts/capture-screenshots.mjs` in headless Chromium with SwiftShader software WebGL across **Desktop (`1440×900`)** and **Mobile (`390×844`)** viewports.
3. Uploads PNGs to the orphan `pr-assets` branch under `pr-<number>/` (leaving your PR branch clean).
4. Posts or updates a single sticky comment (`<!-- globe-pr-screenshots -->`) on the PR with side-by-side **Before (`main`) vs After (PR)** tables and any captured console/page errors.

#### Workflow for Agents in Containers Without Chromium
If your container has no Chromium/Playwright binary installed, do **not** give up on screenshots:
1. If your PR changes or introduces a specific UI state not already covered by `scripts/screenshots/scenarios.mjs`, add a scenario there so the workflow captures it on both `main` and your PR.
2. Push your branch and open the PR (mentioning in the Screenshots section that automated Before/After screenshots are posted by the **PR Screenshots** workflow).
3. Wait for the **PR Screenshots** workflow run to finish (`gh pr checks <number>` / `gh run list --branch <branch> --workflow "PR Screenshots"`).
4. Optionally download and visually inspect the generated PNGs from `pr-assets` (e.g., via `gh api "repos/alexboden/globe/contents/pr-<number>"` or the workflow artifact) to verify the 3D globe rendered cleanly, text isn't clipped, and there are zero console errors.
5. You can also trigger screenshots manually for any open PR via **Actions → PR Screenshots → Run workflow** (or `gh workflow run pr-screenshots.yml -f pr_number=<number>`).

### Local Capture (When Chromium Is Available)
If running locally on a machine with Chromium installed:

```bash
npx playwright install chromium   # one-time browser install
npm run build
npm run screenshots               # writes PNGs + manifest.json to .screenshots/ (gitignored)
# Filter to specific scenarios:
npm run screenshots -- --scenarios learn-hub,daily-challenge
```

### Hosting Rules
- **Never** reference local filesystem paths in PR descriptions (GitHub cannot render them).
- **Never** commit temporary PR screenshots to your feature branch (keep the PR diff and `main` history clean).
- For any manual screenshot uploads, upload to the orphan `pr-assets` branch via the GitHub Contents API and embed using a commit-pinned or branch GitHub blob raw URL:

```bash
SLUG="feat-my-change"
FILE="after-desktop.png"

node --input-type=module -e '
  import fs from "node:fs";
  process.stdout.write(JSON.stringify({
    message: `Add PR screenshot ${process.argv[1]}/${process.argv[2]}`,
    branch: "pr-assets",
    content: fs.readFileSync(process.argv[3]).toString("base64"),
  }));
' "$SLUG" "$FILE" "/path/to/${FILE}" \
  | gh api -X PUT "repos/alexboden/globe/contents/${SLUG}/${FILE}" --input -
```

Embed manually uploaded images with:

```markdown
![After — Desktop](https://github.com/alexboden/globe/blob/pr-assets/feat-my-change/after-desktop.png?raw=true)
```

---

## 5. Opening the Pull Request

Whenever your work is complete and verified, **always open a Pull Request automatically** before handing it off for review — do not wait for the user to ask or leave completed work only in a local worktree.

1. Review your own diff (`git status` and `git diff origin/main...HEAD`) to ensure all intended changes are committed cleanly and no temporary files or screenshots were committed.
2. Push your branch:
   ```bash
   git push -u origin <branch-name>
   ```
3. Create the PR with `gh pr create`:
   ```bash
   gh pr create --base main --head <branch-name> \
     --title "<concise summary of change>" \
     --body "$(cat <<'EOF'
   ## Summary
   - <What changed and why>

   ## Screenshots
   | Before | After |
   | --- | --- |
   | ![Before](https://github.com/alexboden/globe/blob/pr-assets/<slug>/before.png?raw=true) | ![After](https://github.com/alexboden/globe/blob/pr-assets/<slug>/after.png?raw=true) |

   ## Verification
   - `npm test` — pass
   - `npm run build` — pass
   - `npm run test:perf` — pass

   ## Notes for Reviewer
   - <Any trade-offs, edge cases, or areas to pay attention to>
   EOF
   )"
   ```
4. Share the **PR URL** and your **worktree path** in your final response so the user can review it.
