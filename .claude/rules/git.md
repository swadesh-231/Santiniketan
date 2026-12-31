# Git rules

- Work on `master`. Don't create branches or ask about them.
- Commit every finished change without asking, one commit per change, using the `commit-commands:commit` skill.
- Stage files by name, never `git add -A`. Leave out unrelated changes and mention them.
- Message: one line, no body, `feat|fix|docs|chore|refactor|style: <specific change>`, lowercase, imperative, under 72 chars, no period.
- Push only when asked, each time.
- Never add Claude attribution, use `--author`, change `git config user.*`, force-push or rewrite pushed history.
