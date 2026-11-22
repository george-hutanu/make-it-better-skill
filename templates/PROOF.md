# PROOF: <run id>

<!-- Copy to the run folder as PROOF.md. Keep every "## " heading, in this order, spelled exactly:
check-proof.mjs finds sections by heading. HTML comments are ignored, so a section holding only
comments counts as empty. Write "None." where a section has nothing. Fill it from metrics.json and
the judges' raw files, never from memory. Then run: node ${CLAUDE_SKILL_DIR}/scripts/check-proof.mjs <run> -->

## Verdict
VERDICT: <WIN | NO CLEAR WIN | LOSS>
LEVEL: <L1 to L7>
<!-- One line why. The verdict can never be above the TALLY verdict below. A self-judged run is
NO CLEAR WIN at most. A FAIL in Gates means no WIN. -->

## Target and goal
<!-- Target, type, size, goal, mode, platform and the screens or files in scope. -->

## Hypothesis
<!-- HYPOTHESIS.md, and the two "HASH HYPOTHESIS.md sha256:<hex>" lines from LOG.md (part 1, part 2). -->

## Evidence
<!-- At least 3 bullets. Each needs a URL or a path that exists (relative to the run folder,
absolute, or ~/). Example: "- E1 the next lesson sits below the fold: before/home-ideal.png" -->

## Considered
<!-- Open mode: 3 to 5 bullets, one per rejected finalist: "- <idea>: lowest score <n>, <why it lost>".
Directed mode: "None." -->

## Change
<!-- One sentence. Then one line per file: "FILE <path> +<added> -<deleted>".
A migration, permission or policy file also needs: "ALLOWED <path> by <spec, story or ADR id>". -->

## Pairs
<!-- One bullet per file in before/: "- <file name> touched" or "- <file name> context".
A touched pair must differ. Any pair that differs must be judged (judges/<pair>/key.json). -->

## Judges
Models requested: <models>, <verified or not verified>
<!-- Paste the PAIR lines and the TALLY line exactly as node ${CLAUDE_SKILL_DIR}/scripts/blind.mjs tally <run>/judges prints
them. check-proof recounts the raw replies and fails on any difference. Add
"SELF-JUDGED, NOT INDEPENDENT" when no fresh judge ran, or "same-vendor judges". -->
TALLY <copy the line>

## Proxy tests
| Test | Before | After | Pass rule | Result |
|---|---|---|---|---|
<!-- Result: PASS, FAIL or UNMEASURED. An UNMEASURED row must be named under Not checked. -->

## Gates
| Gate | Before | After | Floor | Tool | Command | Result |
|---|---|---|---|---|---|---|
<!-- The first cell names the gate; the last cell is PASS, FAIL or UNMEASURED. -->

## Speed and motion
<!-- Tables when speed or motion changed, the same way (first cell a name, last cell the result);
else "Not applicable: <why>". -->

## Claims
<!-- One bullet per claim, each tagged: "- MEASURED: ...", "- PROXY: ..." or "- HYPOTHESIS: ...".
A predicted effect on a live metric is HYPOTHESIS until it is measured after shipping. -->

## Checks run
<!-- One bullet per command: "- exit <code>: <command>". Every code must be 0.
Stage B needs at least one (the project's own checks). -->

## Risks and rollback
<!-- At most 5 lines "<risk>: <how it was checked, or why not>": dark mode, largest text,
platform parity, offline, Reduce Motion, any open question touched.
Rollback: "Nothing merged; branch <name> can be deleted" or "git revert <sha>, no data to restore". -->

## Not checked
<!-- Owner checks, and every UNMEASURED row by its name, with why it could not be measured here. -->

## Also noticed
<!-- At most 3 lines of problems seen outside the scope, or "None." -->
