# Rules Manifest — Aamontron

> **Purpose**: Index of all rule files with loader triggers.
> **Location**: `.claude/rules/manifest.md`
> **Loads**: Referenced by `.claude/CLAUDE.md`

---

## Rule Files

| File | Size | Purpose | Loader Trigger |
|------|------|---------|----------------|
| `core.md` | 2.5 KB | Standing constraints, conflict hierarchy, project essentials, doubt procedure | **Every task** — always active |
| `workflow.md` | 1.8 KB | Before/after task procedures | **Every task** — task lifecycle |
| `skills.md` | 1.1 KB | Skills reference, dev commands | **On-demand** — when Angular/Material work detected |

---

## Loading Strategy

| Scenario | Files Loaded |
|----------|--------------|
| Any task (default) | `core.md` + `workflow.md` |
| Angular/Material component work | + `skills.md` |
| Documentation-only work | `core.md` + `workflow.md` (skills not needed) |
| Quick reference / lookup | Consult this manifest, load single file |

---

## Rule Format

- **core.md**: Full Loader/Loads/Behaviour Change/Rule format (explicit metadata for debugging)
- **workflow.md**: Simplified to Rule only (procedural, no loader metadata needed)
- **skills.md**: Simplified to Rule only (reference data, no loader metadata needed)