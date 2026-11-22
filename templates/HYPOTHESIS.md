# Hypothesis: <run id>

<!-- How to use this template (this comment is not copied):
1. Copy the "Part 1" block below into <run>/HYPOTHESIS.md and fill it in. Stop there.
2. Lock it: node ${CLAUDE_SKILL_DIR}/scripts/run.mjs hash <run> HYPOTHESIS.md
   This appends "<time> HASH HYPOTHESIS.md sha256:<hex> bytes=<n>" to LOG.md. Lock before IDEAS.md exists.
3. After the pick, the pick fixes, the bold check and CHANGE.md, append the "Part 2" block at the end of the file. Never edit a line above it:
   run.mjs refuses a new lock when the locked bytes changed, and check-proof fails the run.
4. Lock again with the same command, before the first after capture. Nothing may follow Part 2.
check-proof reads the first HASH line as the part 1 lock and the last as the part 2 lock. -->

## Part 1: problem
- Target and job: <screen or file, and the job a person comes to it for>
- Problem: <one sentence, in the person's words where possible>
- Because we saw: <evidence ids from AUDIT.md, each with a path or URL>
- Highest evidence grade: <A to F>
- Goal metric: <the live metric this should move, and where it is read, or "no live metric">
- Proxy and baseline: <proxy test, its result on the before, the command that produced it>
- Guardrails: <what must not get worse: gates, other screens, speed, accessibility>
- Not changing: <at least 3 things kept out of scope>
- Frozen expected answers: <the correct answer for each proxy test task, written before any idea>

## Part 2: change
<!-- Append only after the pick (step 4 of the run). Everything above this line is locked. -->
- We believe: <changing X for Y will move the proxy from A to B> (Small folded pick: one line for r1, one for r2)
- Mechanism: <why it works, one line, and the lens it came from>
- Proxy: <from> to <to> (the pass rule written in Part 1)
- Goal metric: <direction and rough size>, predicted, not measured
- Failed if: <proxy result or guardrail that means the change lost>
- Measure after shipping: <metric, where, when, and the smallest count that can show it>
- Claim tags: <every claim above tagged MEASURED, PROXY or HYPOTHESIS>
