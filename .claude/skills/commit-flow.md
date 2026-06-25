---
name: commit-flow
description: Stage and commit uncommitted changes in logical groups with Conventional Commits messages, semantic-release impact analysis, explicit user gates between phases, and optional push + PR creation. Use when the user asks to commit changes, commit work, or wants a structured git commit workflow with PR creation. Triggers on phrases like "commit my work", "commit and push", "make commits separately", "ship this branch".
---

# /commit-flow — Conventional Commits with Release Impact

A gated, multi-phase git commit workflow. **Never skip steps. Never auto-commit.** The user has explicit approval gates between every phase — wait for confirmation before proceeding.

If the working tree is clean (`git status --short` empty), say so and stop. Nothing to commit.

---

## Step 1 — Inventory all uncommitted changes

1. Run `git status --short` and `git diff --stat HEAD` to enumerate every modified, added, deleted, and untracked path.
2. Group files by feature/area for readability — never list 100+ files flat. Reasonable groupings: by top-level feature folder (`src/features/<x>`), by component layer (`shad-ui/`, `ui/`, `ui/form/`), by API surface (`api/client/<x>/`), by route group (`app/(group)/...`), by config/docs/deps.
3. For each file or group, give a one-line description of what it does. Spot-check diffs (`git diff HEAD -- <path> | head -50`) for non-obvious files. Infer from path + line counts where reasonable. Do NOT read every diff — be strategic.
4. **Gate**: ask the user `"Confirm this is the scope you want committed? (approve / list files to exclude / abort)"` and **stop**.

Do not proceed past Step 1 without explicit confirmation.

---

## Step 2 — Group into logical commits

Once Step 1 is approved:

1. Propose commits in **dependency order**: deps & infra first → primitive refactors → features → fixes → chores/docs last.
2. Each group should represent ONE cohesive unit of work — a feature, a bug fix, a refactor, a config change. Don't bundle unrelated concerns.
3. Show the proposed grouping as a table:
   ```
   | # | type/scope | subject | files | bump |
   ```
4. **Gate**: ask `"Approve groupings, or merge/split any? (approve / 'merge X+Y' / 'split N by ...')"` and **stop**.

Do not proceed past Step 2 without explicit approval.

---

## Step 3 — Draft Conventional Commits messages

For each approved group, draft a message following the Conventional Commits spec.

### Format

`<type>(<scope>): <subject>` — title, lowercase subject, no trailing period, max 72 chars.

Multi-line body when the change spans concerns:
```
<type>(<scope>): <subject>

- Bullet describing concern 1
- Bullet describing concern 2

Optional explanatory paragraph.
```

### Allowed types and semantic-release bumps

| Type | Bump | Use for |
|------|------|---------|
| `feat` | **minor** (1.x.0) | New user-facing capability |
| `fix` | **patch** (1.0.x) | Bug fix |
| `perf` | **patch** (1.0.x) | Performance improvement |
| `revert` | **patch** (1.0.x) | Reverting a prior commit |
| `docs` | none | Docs-only changes |
| `style` | none | Formatting, whitespace |
| `chore` | none | Tooling, deps, config |
| `refactor` | none | Code restructure, no behavior change |
| `test` | none | Test additions/changes |
| `build` | none | Build system, file conventions |
| `ci` | none | CI/CD config |

### Required rules

- **Always include a scope** (`feat(auth):`, `fix(api):`, `chore(deps):`, `feat(ui):`, etc.). Pick the most specific area touched.
- **Breaking changes**: add `BREAKING CHANGE: <description>` footer to the body. This forces a **major bump** (x.0.0) regardless of type. **Warn the user explicitly** when proposing one — they may want to defer or split.
- **Multi-concern commits**: prefer splitting first; only use a body bullet list when the concerns are tightly coupled.

---

## Step 4 — Release impact summary

After all messages are drafted, present:

- **Release-triggering commits**: list with bump level
- **Silent commits** (no-release types): list
- **Net version bump**: highest level wins (major > minor > patch > none). State explicitly: `"These commits will trigger a <level> release: 1.4.0 → 1.5.0"` (use actual current version from `package.json` if relevant).
- **Multi-bump warning**: if there are 2+ release-triggering commits, note: `"If your release strategy tags per-commit you'll get N versions; if it bundles per-push, one <level> bump."`
- **Breaking-change check**: surface any `BREAKING CHANGE` footers prominently. Confirm the user actually intends each major bump.

---

## Step 5 — Final approval gate

Present every proposed commit message together (numbered, in commit order). Ask:

`"Approve all, edit any, or revise? (approve / edit #N: <new message> / revise N for <reason>)"`

**Stop.** Do not proceed past Step 5 without explicit per-message approval (or "approve all").

---

## Step 6 — Stage and commit each group

For each approved group, in dependency order:

1. **Stage by explicit path** — never `git add -A` or `git add .` (sensitive files: `.env*`, credentials, large binaries can sneak in).
   ```bash
   git add path/to/file1 path/to/file2 ...
   ```
2. **Commit with HEREDOC** for proper multi-line formatting and the Co-Authored-By trailer:
   ```bash
   git commit -m "$(cat <<'EOF'
   <type>(<scope>): <subject>

   <optional body>

   Co-Authored-By: Claude <noreply@anthropic.com>
   EOF
   )"
   ```
   Use the actual current model name in the trailer (e.g. `Claude Opus 4.7 (1M context)`).
3. **Verify** with `git log --oneline -1` after each commit.
4. **Pre-commit hook failure**: investigate and fix the underlying issue, then create a NEW commit. **Never** `--amend` after a hook failure — the prior commit didn't happen and amending modifies an unrelated commit.

---

## Step 7 — Commit summary

After all commits land, show:

| # | hash | type/scope | subject | files | bump |

Plus the cumulative release impact from Step 4 restated as fact (now committed).

---

## Step 8 — Push prompt

1. Run `git branch --show-current` to surface the active branch.
2. Ask: `"Do you want to push these commits to <branch>?"` and **wait** for explicit confirmation.
3. On `"yes"`:
   - If the branch has no upstream: `git push -u origin <branch>`
   - Otherwise: `git push`
4. **Never** force-push unless the user explicitly types `--force` or `force push` in their reply.
5. **Never** push to `main`/`master` directly without a second explicit confirmation.

---

## Step 9 — PR prompt

After push (or after the user declines push), ask:

`"Do you want to open a pull request?"` — wait for explicit confirmation.

On `"yes"`:

1. Ask: `"Which branch should this PR target?"` — wait for input. If they say "default" or just confirm, use the repo's default branch (`gh repo view --json defaultBranchRef -q .defaultBranchRef.name`).

2. Auto-generate the PR title and body from the committed messages:
   - **Title**: short umbrella summary. For single-scope pushes use that scope's dominant message. For multi-scope pushes use a generic `chore: <umbrella>` or pick the highest-impact `feat(...)`.
   - **Body** (Markdown):
     ```
     ## Summary
     <1–2 sentences capturing the overall change>

     ## Changes
     - <type>(<scope>): <subject>
     - <type>(<scope>): <subject>
     ...

     ## Release Impact
     <bump level + version delta from Step 4>

     ## Breaking Changes
     <only if applicable — list each BREAKING CHANGE footer>
     ```

3. Show the full draft. Ask: `"Approve or edit? (approve / edit title: ... / edit body: ...)"`

4. On approval, create with HEREDOC body:
   ```bash
   gh pr create --base <target> --title "<title>" --body "$(cat <<'EOF'
   <body>
   EOF
   )"
   ```

5. Return the PR URL from `gh pr create`'s output so the user can click through.

---

## Hard rules (apply to every step)

- **Never** stage with `git add -A` or `git add .` — always specific paths.
- **Never** skip hooks (`--no-verify`, `--no-gpg-sign`) unless the user explicitly asks for it.
- **Never** `--amend` after a hook failure — create a NEW commit.
- **Never** push to `main`/`master` without double confirmation.
- **Never** force-push without explicit user instruction.
- **Always** include the `Co-Authored-By:` trailer with the current model name.
- **Always** respect the file scope the user approved in Step 1 — don't quietly include pre-existing dirty files they didn't sign off on.
- **Always** ask before destructive operations (`git reset --hard`, `git checkout --`, deleting files).
- If a `.env*` or credentials-shaped file appears in the staging set, **flag it loudly** before committing.
