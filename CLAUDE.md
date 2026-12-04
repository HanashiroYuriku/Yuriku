@AGENTS.md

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
