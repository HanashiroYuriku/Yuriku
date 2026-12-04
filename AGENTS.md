<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Working on this repo

- Read `docs/DESIGN.md` before changing anything visual, and `README.md` for scripts and
  where content lives.
- Reply to the owner in Indonesian. Code, comments, commit messages and docs stay in English.
- Commit in small logical steps. Do not add any `Co-Authored-By` trailer to commit messages.
  Do not push; the owner pushes.
- `npm run lint` and `npm run build` must pass before every commit. Stage files by name, not
  with `git add -A`.
- All copy lives in `src/content/site.ts`. After adding kanji or kana anywhere, run
  `npm run fonts:jp`.
- Keep contrast at WCAG AA and respect `prefers-reduced-motion`.
- When adding, changing or removing an easter egg or date-based detail, update
  `docs/EASTER-EGGS.md` in the same commit.
