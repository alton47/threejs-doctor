# Agent guide

- Zero runtime dependencies. Keep it that way.
- One rule per file in `src/rules/`, auto-loaded.
- Add `fix: [old, new]` only for pure renames.
- Run `npm test` before every commit.
