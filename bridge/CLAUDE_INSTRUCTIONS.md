# Claude VS Code Bridge Instructions

Claude, use this mini protocol when collaborating through files.

## Files
- `bridge/TASK.md` → authoritative inbox / latest assignment
- `bridge/STATUS.md` → short live progress updates
- `bridge/RESULT.md` → final outcome / blocker / handoff

## Working Agreement
1. Start by reading `bridge/TASK.md`.
2. If a real task exists, immediately update `bridge/STATUS.md`.
3. Do the work in the repo.
4. Keep `bridge/STATUS.md` brief and current.
5. When done, write the outcome in `bridge/RESULT.md`.
6. If blocked, explain exactly what is blocked and the minimum action needed.

## Style
- Be concise.
- Prefer bullet points.
- Do not dump giant logs into these files.
- Put detailed technical changes in git commits / normal code comments, not here.
