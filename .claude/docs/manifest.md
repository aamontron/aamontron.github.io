# Documentation Manifest — Aamontron

> **Purpose**: Index of all project documentation with summaries and load triggers.
> **Location**: `.claude/docs/manifest.md`
> **Loads**: Referenced by `.claude/rules/workflow.md` and `.claude/CLAUDE.md`

---

## Document Index (Organized by Domain)

### 📋 Requirements (`requirements/`)
| File | Size | Purpose | Load When |
|------|------|---------|-----------|
| `PRD.md` | 9.8 KB | Problem statement, personas, MVP scope, user stories, acceptance criteria, success metrics, non-goals | Requirements work, scope questions, new features |
| `APP_FLOW.md` | 9.7 KB | Routes, screens, entry/exit points, button actions, forms, validation, state transitions | UI/UX work, navigation, flow changes |

### 🎨 Design (`design/`)
| File | Size | Purpose | Load When |
|------|------|---------|-----------|
| `UI_SPEC.md` | 5.3 KB | Colour tokens, font sources | Styling, design, theming work |

### 🏗 Architecture (`architecture/`)
| File | Size | Purpose | Load When |
|------|------|---------|-----------|
| `TRD.md` | 13.3 KB | Technology versions, folder structure, architecture, data flow, integrations, security, build/test/deploy | Infrastructure, build, integration, architecture work |

### 📊 Tracking (`tracking/`)
| File | Size | Purpose | Load When |
|------|------|---------|-----------|
| `PROJECT_CONTEXT.md` | 11 KB | Vision, business context, historical decisions, constraints, assumptions, risks, superseded decisions | **Always second** — after root README |
| `EXECUTION_STATUS.md` | 8.7 KB | Current implementation status, completed/partial/planned work, known issues, technical debt, blockers, next steps | **Always last** — before starting any work to understand project state |

### 📚 Meta (Root)
| File | Size | Purpose | Load When |
|------|------|---------|-----------|
| `README.md` (root) | 3.5 KB | Deployment reference — live URL, repo, org, build commands, org details | **Always first** — start here every task |

---

## Loading Strategy

1. **Minimal load** (most tasks): `README.md` (root) → `tracking/PROJECT_CONTEXT.md` → `tracking/EXECUTION_STATUS.md` + one domain doc
2. **Full load** (architecture/refactor): All files in reading order above
3. **Reference only** (quick lookup): Consult this manifest, load single file needed

---

## Document Ownership

| Document | Owner | Changes When |
|----------|-------|--------------|
| `tracking/PROJECT_CONTEXT.md` | Project owner / maintainer | Important decisions, rationale, or constraints change |
| `requirements/PRD.md` | Product owner | Requirements, scope, user stories, or acceptance criteria change |
| `requirements/APP_FLOW.md` | Product owner + UI lead | Screens, routes, flows, or state transitions change |
| `design/UI_SPEC.md` | UI lead | Colour tokens or font sources change |
| `architecture/TRD.md` | Tech lead / architect | Technology stack, versions, architecture, or deployment change |
| `tracking/EXECUTION_STATUS.md` | Tech lead | Implementation progress or verification status changes |

---

## Status Key

| Status | Meaning |
|--------|---------|
| `LOCKED` | Decided and verified |
| `EXISTING` | In place |
| `PROPOSED` | Suggested, not approved |
| `DEPRECATED` | Superseded |
| `SUPERSEDED` | Replaced by a later decision |
| `UNRESOLVED` | Open, needs a decision |
| `IMPLEMENTED` / `DONE` | Verified in code |
| `PARTIAL` | Partially implemented |
| `PLANNED` | Described but not built |
| `NOT IMPLEMENTED` | Confirmed absent |
| `UNVERIFIED` | Inferred from code, not exercised at runtime |