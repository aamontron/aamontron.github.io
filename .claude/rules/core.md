# Core Rules — Aamontron

**Loader**: Claude Code (harness)
**Loads**: Every task (always active)
**Behaviour Change**: Agent adheres to hard constraints, resolves conflicts via hierarchy, uses project constants, follows decision procedure for uncertainty.

---

## Standing Constraints

- **Do not push without explicit instruction.** The user controls when changes are pushed. Commit locally; ask before pushing.
- **Do not implement out-of-scope features, silently change locked decisions, or mark unverified work as complete.**
- **Documentation-only work** must not modify application code, dependencies, configuration, or deployment settings.

---

## Conflict Handling Hierarchy

When conflicts arise, apply in order:

1. **Source code is evidence of current implementation.** If a document says something the code does not do, the code wins — and the document is wrong and must be fixed.
2. **Explicit user decisions and approved requirements govern intended behaviour.** A decision recorded in `PROJECT_CONTEXT.md` or `PRD.md` overrides what the code currently does; the discrepancy must be flagged, not silently resolved.
3. **Technical documents record approved constraints.** `TRD.md` and `UI_SPEC.md` document what is `LOCKED`; proposing to change a `LOCKED` decision requires explicit approval.
4. **Early planning assumptions (root) are historical.** Their claims are quoted inline in `PROJECT_CONTEXT.md` where they matter. They are never the source of truth for the current system. When a quoted historical claim conflicts with reality, `PROJECT_CONTEXT.md` records the truth and the claim is labelled `SUPERSEDED`.
5. **Never mark unverified work as complete.** Only record verification you actually performed. Distinguish tests actually executed from tests not run.

---

## Project Essentials

| Item | Value |
|---|---|
| Live site | https://aamontron.github.io/ |
| Repository | https://github.com/aamontron/aamontron.github.io |
| Default branch | `main` (tracks `origin/main`) |
| Deploy branch | `gh-pages` (auto-created by `.github/workflows/deploy.yml`) |
| Build command | `npx ng build --configuration=production --base-href=/` |
| WhatsApp number | +91 74885 80857 (`917488580857` in `environment.*`) |
| Only non-English content | Bengali brand logo `আমন্ত্রণ` in the header |

---

## When In Doubt

Read the docs. If the docs are silent or contradict each other, inspect the code, report the discrepancy, and ask before deciding.