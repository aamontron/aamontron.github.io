# Skills & Resources — Aamontron

**Loader**: Claude Code (harness)
**Loads**: On-demand (when Angular/Material work detected)

---

## Available Skills

| Skill | Purpose |
|---|---|
| `angular-material-help` | Angular Material patterns and best practices for this project |
| `angular-developer` | General Angular component/service patterns |
| `.claude/docs/README.md` | Documentation index and reading order |
| `.claude/docs/TRD.md` | Technology stack, versions, architecture |

---

## Invoking Skills

```bash
/skill angular-material-help
/skill angular-developer
```

Or use the skill directly:
```
/skill angular-material-help
```

---

## Development Commands

```bash
# Install dependencies
npm ci

# Build for production
npx ng build --configuration=production --base-href=/

# Run development server
ng serve

# Run tests
ng test

# Check git status/diff
git status
git diff

# Commit and push
git add <files>
git commit -m "message

Co-Authored-By: Sayan Samanta <ws.dev.sayan@gmail.com>"
git push
```