# AGENTS.md — LIMBUZZ Web

## Scope and first read

Work exclusively in the existing `coded-devs/limbuzz-web` checkout. The parent directory is a separate repository; the Android app and external APK are outside this task. Keep changes local. Do not create another application, repository or worktree, add infrastructure, or deploy without explicit instruction.

Read these permanent sources before substantive work, then inspect relevant code, tests and any nested instructions:

- `PRODUCT.md`: product behavior, audience, public claims and MVP scope.
- `DESIGN.md`: website identity, creative latitude and experience quality.
- `SYSTEM.md`: architecture, release boundaries, configuration and validation.
- `ASSETS.md`: asset provenance, missing media and replacement requirements.
- `references/LIMBUZZ_Brand_Guide.pdf`: original identity reference.
- `README.md`: local setup and navigation through the repository.

Explicit user instructions take priority. Verified APK evidence governs release-specific claims; documented mobile behavior governs emergency semantics; the brand PDF governs public identity. Record unknowns rather than inventing facts. Read the relevant installed guides in `node_modules/next/dist/docs/` before framework changes. Preserve the generated block below.

## Model and ownership

Use the currently selected model as lead. Delegate or switch models only with explicit user permission. If permitted, assign narrow ownership, avoid overlapping edits and recursive delegation, verify the results, and report actual roles/models when known.

## Git and authorization

Before changes, confirm the repository root, remotes, current branch and `git status --short --branch`. Inspect existing changes and preserve user work. Work on the authorized current checkout; do not silently switch, reset, stash, clean or overwrite changes.

The intended publication workflow is stable `main`, integration `dev` once established, and scoped `feat/*`, `fix/*`, `refactor/*`, `docs/*` or `chore/*` branches. Inspect actual refs; do not assume `dev` or branch protection exists. Before authorized publication, establish the intended base and task branch; never create an integration branch by surprise. Use the repository's scoped branch conventions when a branch is authorized. Synchronize only when requested, using `git pull --ff-only` on the correct clean tracking base; report divergence or conflicts.

Implementation permission does not authorize commits, pushes, PRs, merges, DNS, CI changes or deployment. Before an authorized push, verify branch/base, intended diff, tests, secrets and staged files. Use concise Conventional Commit-style messages and push only the task branch (`git push -u origin <branch>` when needed). Never force-push or bypass protection. PRs normally target established `dev`, otherwise the agreed base; release PRs to `main` are separate. Include behavior, rationale, validation, UI evidence where relevant, risks and release limitations. Direct pushes to `main`/`dev` or merging require explicit authorization.

Keep APKs, signing material, secrets, private recordings, raw personal data, build output and unrelated changes out of commits. SYSTEM.md owns the exact public/internal distribution boundaries.

## Work loop

1. Inventory relevant routes, components, CSS, dependencies, configuration, assets, tests and project-owned Markdown. Preserve useful legal/reference material and existing behavior. Consolidate unique instructions into the permanent sources above before removing obsolete documentation; do not add parallel prompt, planning or research files.
2. Implement the simplest justified structure. Preserve URLs, update all consumers and tests, and remove demonstrably unused code. Avoid generic frameworks, empty folders or new infrastructure for a landing page.
3. For an authorized visual redesign, explore distinct directions and choose a coherent original composition. DESIGN.md supplies the quality bar, not a fixed wireframe. Discovery/foundation tasks stop before that redesign.
4. Follow PRODUCT.md for honest claims and ASSETS.md for real media and deliberate placeholders. Preserve both release gates in SYSTEM.md.
5. Run the quality scripts and inspect the rendered experience at the viewports in SYSTEM.md. Exercise navigation, keyboard access, reduced motion, simulated hold/skip/replay, community states, FAQ and release states. Report actual results and unavailable checks.
6. Handoff the rationale, structure, documentation changes, validation evidence, missing assets and remaining limitations. Keep all changes local until separately authorized.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
