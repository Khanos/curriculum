---
name: factory
description: Run or inspect the issue-driven Software Factory in Codex. Use for explicit requests to run factory jobs, drain its queue, or resume a job after feedback.
---

# Software Factory

Run from the target project's Git root. Use the existing commands and report
their outcome. The factory can push branches, post comments and open PRs.

- Run a requested issue with `factory/bin/codex-run run <issue>`.
- Drain the queue with `factory/bin/codex-run run` when the user requests it.
- Inspect local jobs with `factory/bin/job summary [<issue>]`.
- To pass the user's feedback on an escalated job, pipe it verbatim to
  `factory/bin/codex-run feedback <issue>`. Then run that issue when requested.
- For an explicit rejection, pipe the user's reason verbatim to
  `factory/bin/codex-run reject <issue>`.

Codex defaults to handing approved PRs to a human. Pass `--auto-merge` on
`run` only when the user requests automatic merges for that run. Use the
factory's scripts for state changes. Read the job's reports for details.
