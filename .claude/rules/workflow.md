# Workflow Rules — Aamontron

**Loader**: Claude Code (harness)
**Loads**: Every task (task lifecycle)

---

## Before Every Task

Before beginning any task, you MUST:

1. **Trigger full context recall** by saying: "Aamontron context" followed by your request.

2. **Read documentation in order** (see `.claude/docs/manifest.md` for index):
   - `README.md` (root) — deployment reference: live URL, repo, org, build commands
   - `.claude/docs/tracking/PROJECT_CONTEXT.md` — vision, business context, historical decisions, constraints, assumptions, risks, superseded decisions
   - Relevant domain doc:
     - Requirements / scope → `.claude/docs/requirements/PRD.md`
     - Screens, routes, flows, state transitions → `.claude/docs/requirements/APP_FLOW.md`
     - Design tokens, colours, typography, layout → `.claude/docs/design/UI_SPEC.md`
     - Technology stack, versions, architecture, deployment → `.claude/docs/architecture/TRD.md`
     - Current implementation status, blockers, next steps → `.claude/docs/tracking/EXECUTION_STATUS.md`

3. **Inspect relevant source code, configuration, tests, and existing Git changes** — do not plan from documentation alone. Source code is evidence of current implementation.

4. **Identify applicable acceptance criteria, non-goals, architectural constraints, and documentation gaps** from the PRD and execution status.

5. **Propose a plan for non-trivial work and seek approval** when scope, security, cost, or locked decisions would change.

---

## After Every Task

After completing any task, you MUST:

1. **Review actual code changes and test results.** Do not report work you did not do.
2. **Update every affected documentation file.** Documentation maintenance is part of task completion, not optional cleanup.
3. **Update `.claude/docs/tracking/EXECUTION_STATUS.md`** whenever implementation progress or verification status changes.
4. **Update `.claude/docs/tracking/PROJECT_CONTEXT.md`** when important decisions, rationale, or constraints change.
5. **Update `.claude/docs/requirements/PRD.md`, `.claude/docs/requirements/APP_FLOW.md`, `.claude/docs/design/UI_SPEC.md`, or `.claude/docs/architecture/TRD.md`** whenever their respective requirements change.
6. **Preserve historical context and record superseded decisions** rather than silently erasing them.
7. **Check cross-document consistency** and report changed files, verification results, and unresolved issues.

**Avoid** rewriting unrelated documents when nothing has changed.