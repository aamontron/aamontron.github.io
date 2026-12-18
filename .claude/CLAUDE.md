# CLAUDE.md — Aamontron (আমন্ত্রণ)

**Mandatory entry point** for every Claude Code task on this project.

---

## Quick Start

**Trigger full context recall:**
> "Aamontron context" + your request

This loads: `CLAUDE.md` → `.claude/rules/core.md` → `.claude/rules/workflow.md` → `.claude/docs/manifest.md` → relevant domain doc.

---

## Rule Manifests

| Manifest | Purpose |
|----------|---------|
| `.claude/rules/manifest.md` | Rule files index with loader triggers |
| `.claude/docs/manifest.md` | Documentation index with load strategy |

---

## Always-Loaded Rules (Every Task)

- **`.claude/rules/core.md`** — constraints, conflict hierarchy, project essentials, doubt procedure
- **`.claude/rules/workflow.md`** — before/after task procedures

## On-Demand Rules

- **`.claude/rules/skills.md`** — Angular/Material skills + dev commands (loads when Angular work detected)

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
| Git author email | `ws.dev.sayan@gmail.com` |

---

## Git Commit Template

```bash
git add <files>
git commit -m "message

Co-Authored-By: Sayan Samanta <ws.dev.sayan@gmail.com>"
git push
```

---

## Key Directives

1. **Source code wins** over documentation discrepancies
2. **Explicit user decisions** (in `PROJECT_CONTEXT.md`/`PRD.md`) override code
3. **`LOCKED` decisions** in `TRD.md`/`UI_SPEC.md` require approval to change
4. **Never mark unverified work as complete**
5. **Update docs as part of task completion** — not optional cleanup
6. **When in doubt**: read docs → inspect code → report discrepancy → ask