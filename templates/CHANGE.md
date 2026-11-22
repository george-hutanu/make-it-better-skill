# Change card: <run id>

<!-- How to use this template (this comment is not copied):
1. Copy everything below into <run>/CHANGE.md at step 4, after the pick, the pick fixes and the bold check, before HYPOTHESIS.md part 2.
2. Fill every field. An empty ripple row or a missing out-of-scope item means the card is not done.
3. Before each commit in Stage B, compare `git diff --name-only <base>...HEAD` with "Files".
   A file not listed is reverted, or added here and the build-or-propose checklist is run again.
   2 unplanned product files send the run back to Stage A. -->

## Idea
- Change: <one idea, 15 words or fewer, that a user could describe in one sentence>
- Card: <idea card ID>, lens <lens>, ladder rung <1 to 4>, under the ceiling: <yes | no>
- Mode: <open | directed>
- Alternative: <the runner-up render, the candidate for go B; on a Small folded pick, r2, proven in judges/cand-2/>
- Bold check: <test (b), (c) or (a), and its result>
- Hypothesis: Because <evidence ids>, changing <element> to <new design> will improve <metric or feeling> without hurting <guardrail>.

## Surfaces
- <screen or page ID>: <platforms>

## Files
<!-- Expected files, one per line, with a rough size. Count only hand-written product files:
at most 12 files and 400 changed lines (tests, docs, generated files, snapshots, string catalogues
and images do not count). -->
- <path>: <about +n -n>

## Scope list
<!-- The elements the change touches. A judge's fix is applied only if it names one of these. -->
- <element>

## Pick fixes
- <a fix 2 or more pick judges named, inside the one change and the scope list; the judges> | none (others go to Also noticed)

## Out of scope
<!-- At least 3 tempting extras you will not do in this run. -->
- <extra>
- <extra>
- <extra>

## Door and gates
- Door type: <two-way | one-way (Stage A only)>
- ONE-SHOT: <no | yes: which permission, review or tracking prompt, and the rollout>
- Build or propose: <build | propose: the checklist line that failed>
- Blocked on: <none | question id>

## Ripple
| Ripple | Plan |
|---|---|
| Other platforms the parity rule covers | <same change on each, or "stays a mock"> |
| UI text | <string keys, through the project's string source> |
| Tokens and shared components | <none changed, or "proposal only"> |
| Docs that describe the surface | <pages, updated in the same commit> |
| Tests and snapshots | <tests updated; none deleted or loosened> |
| Store screenshots, listings, marketing pages | <"retake needed" or "none"> |
| Accessibility | <largest text, screen-reader name, contrast, Reduce Motion> |

## Rollback
- Undo: <"Nothing merged; alternative kept at <path>" | "git revert <sha>, no data to restore">
- Also invalidates: <store screenshots, a docs page, snapshots, or "nothing">
- Flag: <none | <name>, removal story <id>, expires <date, within 14 days>>
