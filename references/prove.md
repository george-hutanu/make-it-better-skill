# Prove

Read this at step 4 for the bold check and at step 5 for the rest. It decides whether the after replaces the before. The helper prompts and the blind protocol are in judge.md.

Contents
1. The after capture
2. Verdicts, outcomes and the win rule
3. The bold check
4. Gates A to K
5. Proxy tests
6. Scorecard
7. Proof levels and claim tags
8. Measurement honesty
9. The experiment gate
10. Fill PROOF.md and run check-proof
11. What check-proof cannot catch
12. Fix rounds and attempts

## 1. The after capture

Capture the after exactly like the before: the same state.json, the same file names in `after/`, the same states, themes, sizes and text sizes, and the same commands from metrics.json. Reason: judges and scripts must react to the change, not to a different clock, theme or data set.
- Product code in Stage A: the after is a mock built with the project's mockup tool, compared with a mock of the current screen built the same way. Never compare a mock with a device shot. Reason: the render method differs more than the change.
- Anything else (a prompt, a doc, a mock, an asset): the real change, made on a copy in the work folder.
- Stage B: capture the after again from the real build and run every judge, gate and check-proof again.
- Pixel-check every pair outside the allowed region with the project's pxdiff, or `node ${CLAUDE_SKILL_DIR}/scripts/png.mjs diff <before> <after>`. Differences outside the changed area mean the states differ: capture again, never publish.
- Rerun every measure from metrics.json on the after, with the same command, and write the result next to the before value.

## 2. Verdicts, outcomes and the win rule

Every run ends with one verdict, first in PROOF.md and first in the final message.
- WIN: every gate passes, the blind tally says WIN, and nothing in this section blocks it. Only a WIN replaces the before.
- NO CLEAR WIN: the gates pass, but the pairs tie or split, or the margin is under 0.5. Do not adopt it.
- LOSS: a judge panel prefers the before on a touched pair, or a gate fails and cannot be fixed inside the scope. Do not adopt it.

Outcomes say where the change lives: PROPOSED (waiting for go), ADOPTED (a non-product target replaced in place), BUILT (a product change in a PR or merged), KEPT OLD (no win; the best loser saved as `alt-<n>/`), BLOCKED (needs an owner decision, with the question id), STOPPED (stop word, budget or a defect in this skill).

The win rule (the 0.5 margin is a house rule):
- Both orders are judged in separate calls. A judge's vote counts only if it picks the same version in both orders. A flip or SAME is a tie.
- 2 judges (Small): both prefer the after. One after and one tie means NEED-TIEBREAK: add the tie-break judge, and the 3-judge rule applies.
- 3 judges: at least 2 prefer the after, and none prefers the before.
- The judge with the lowest after score must score the after at least 0.5 above its own before score. Reason: in past runs two judges differed by up to 2.2 points on one image, so a smaller margin sits inside the noise.
- Over the touched pairs: the after wins more than half, loses none, and loses no context pair.
- Also blocking, and not counted by the script: any regression two judges name in REGRESSIONS, or any rubric line where the after's median over the judges is 1 point or more below the before's. Read them with `grep -h "^LINE\|^REGRESSIONS" <run>/judges/<pair>/raw-*.txt`.
- A failed gate overrides every judge.
- Never call a tie a win. Never loosen a gate or weaken the change to pass one.

Why the bar is high: about 1 in 3 tested ideas improves its metric at Microsoft, and about 1 in 10 at Booking.com, Google Ads and Netflix. A loss reported honestly counts as delivering. A regression adopted silently does not.

Sources:
- https://airbnb.tech/wp-content/uploads/sites/19/2025/10/ABTestingIntuitionBusters.pdf (Table 2)
- https://arxiv.org/html/2306.05685v4 (section 3.4)

## 3. The bold check

Run it at step 4 on the picked render with the pick fixes applied, before you write CHANGE.md. On a Small folded pick, run it on each render. Use test (b) or (c) first; you run them yourself, with no helper. Use test (a) only when neither can apply to the target (1 helper call). It passes if one of these holds:
- (b) Taps or steps to the goal fall by at least 1.
- (c) At 25% size (`ffmpeg -i in.png -vf scale=iw/4:-1 quarter.png`), the blur test's 1st or 2nd element becomes the element the diagnosis named.
- (a) A fresh agent shown both versions, labelled 1 and 2, names the change in one sentence.
Write the test used and its result in CHANGE.md, field "Bold check". Reason: the check must see the version that will be locked and proven, and (b) and (c) cost no call.

The pixel-diff percentage is information only. A change that passes none of them is a tweak. A tweak does not count as an attempt: go back to ideas. Reason: the owner asked for a bold change, and a change nobody can name is not one. A one-value change that a gate or the diagnosis needs is allowed, labelled "fix".

## 4. Gates A to K

Gate rules:
- Every floor holds on the elements in the scope list. For everything else, count rows (violations, clipped texts, unnamed controls, new tells) never go up, and old violations outside the scope go under Also noticed. Reason: a fix outside the scope cannot be proven against the same before. A drop that stays above its floor, such as 7:1 to 5:1, is allowed and written down.
- Where the project is stricter, the project wins. The project file holds the project's numbers, tools and commands; never change them.
- A failed gate overrides any judge or score. Fix it inside the scope, or the candidate is a LOSS.
- A gate that can be measured here and was not is UNMEASURED, and it blocks a WIN. A gate that physically cannot be checked here (haptic feel, 120 Hz smoothness, real screen-reader speech, touch latency) is an owner check, listed under Not checked, never reported as passed.
- A gate that does not apply to the type gets one row with the reason.
- Measure, never eyeball. Each row names its tool and its exact command.

| Gate | Floor (general; the project file may be stricter) | Detail in |
|---|---|---|
| A. Accessibility floors | Contrast 4.5:1 for all text (house rule) and 3:1 for non-text marks (WCAG 1.4.11). Targets 44 pt iOS, 48 dp Android, 24 CSS px web (44 when the project rule says so). Text at least 11 pt on iOS, no Ultralight, Thin or Light UI text. Colour never the only signal: check a greyscale copy, `ffmpeg -i after.png -vf hue=s=0 grey.png`. Focus visible. No more than 3 flashes per second. | the a11y reference |
| B. Large text and reflow | iOS AX5, Android font scale 2.0, web 200% zoom and 320 px reflow: 0 clipped or overlapping texts. Copy fits on the smallest phone. `performAccessibilityAudit()` passes on every changed iOS screen. | the a11y reference |
| C. Display modes | Light and dark, Increase Contrast, Reduce Transparency, and Bold Text with both on. Text over a gradient or photo passes on its lightest and darkest ground. A new colour is a token with light and dark values. | the a11y reference |
| D. Screen reader | Diff the accessibility tree before and after. Every control's name includes its visible text (WCAG 2.5.3). Write an owner check for the spoken order. 0 new axe violations on the web. | the a11y reference |
| E. Gestures | Each gesture has a visible one-tap control and a named accessibility action (WCAG 2.5.1, 2.5.7). It starts clear of screen edges and never takes over the back swipe. | the a11y reference |
| F. Platform and design system | An HIG checked table: page, URL, change date, sentence relied on (15 words at most), before and after. Read pages as JSON from `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`. Colours only from tokens: any hex or rgba() hit in the diff outside token files fails. Other literal counts may not rise. Pixel check of the changed area; type and spacing rules; the native-slop list. | the type's playbook, the bans reference |
| G. Copy and language | The project's language linters pass. The slop scan on added lines only finds 0 hits. A claims ledger: each factual claim with the source that makes it true and the states where it is false. | the copy playbook, the bans reference |
| H. Blast radius | Every screen that uses a changed part shows 0 differing pixels outside the scope (pxdiff with a mask, or `ffmpeg -i before.png -i after.png -lavfi ssim -f null -` giving All:1.000000). An unexplained difference is a LOSS. | this section |
| I. Honesty and pressure | 0 hits on the dark-pattern ban list. Accept and decline are symmetric. Store review risk is rated with guideline IDs. | the bans reference, the conversion reference |
| J. Web basics | No regression: `document.documentElement.scrollWidth <= innerWidth`; inputs at least 16 px; Tab presses to the primary action no more than before; SEO basics hold. Never change robots or indexing. | the web playbook |
| K. AI tells | 0 new tells. 3 or more tells inside the changed area fail. Old tells outside the scope are reported, not failed. | the bans reference |

Speed and motion, when the change touches them (detail in the speed and motion playbooks):
- Speed: 5 runs locally, 3 at most on shared staging. Pass when the after is 20% or 100 ms faster and its maximum is below the before's median (house rule). Web budget LCP 2.5 s, INP 200 ms, CLS 0.1 (lab numbers, labelled "lab"). No change may make LCP more than 10% worse or add more than 0.02 CLS, 50 ms TBT or 100 KB transferred.
- Motion: each duration within 33 ms of the spec. Under Reduce Motion, a cross-fade of 250 ms or less, or an instant change. 3 interruption cases. Contact sheets at 2 fps.

An axe pass is evidence, not proof: in one government test, 29% of 143 barriers were missed by all 10 tools, and Deque reports that axe found 57% of issues by volume (a vendor figure).

Sources:
- https://www.w3.org/TR/WCAG22/
- https://developer.apple.com/design/human-interface-guidelines
- https://developer.apple.com/videos/play/wwdc2023/10035/
- https://developer.android.com/guide/topics/ui/accessibility/apps
- https://accessibility.blog.gov.uk/2017/02/24/what-we-found-when-we-tested-tools-on-the-worlds-least-accessible-webpage/
- https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues/
- https://web.dev/articles/vitals

## 5. Proxy tests

Proxy-test calls do not count toward the helper total, but they count toward the concurrency cap. Run the proxy tests HYPOTHESIS.md part 1 named, on the after, with the same prompts and frozen answers as the before half in `judges/proxy-before/`. Save the after half in `judges/proxy-after/`. Prompts: judge.md, sections "Five-second reader", "First-click trial" and "Task runner".

| Test | Size | Pass rule |
|---|---|---|
| First-click | 5 trials per version on Small, 10 on Medium and Large | 4 of 5 (Small) or 8 of 10 land inside the primary control's frame, and not fewer than the before |
| Five-second | 3 readers per version on Small, 5 on Medium and Large | The after's total is higher and it is lower on no question |
| Five-second, paired | Used when the before already has full marks | The after wins 2 of 3, or 4 of 5 |
| Task run | 3 to 5 tasks, 5 runs each | Success does not drop, and the median steps fall |
| KLM time | Expert tools | At least 20% less estimated time (house rule) |
| Counts | Every flow | Screens, taps, typed characters and fields, before and after |
| Diagnosis rescore | Every run | A fresh agent rescores the diagnosis table on the after |

- A wrong answer to "what is this" or "what would you tap" on the after blocks adoption, whatever the totals. Reason: those two answers are the job of a first viewport.
- KLM is relative only: K 0.28 s per character, P 1.1 s, B 0.1 s, H 0.4 s, M 1.35 s, plus measured system waits. These are desktop values, so compare the before with the after and never quote them as touch times.
- The task runner has browser tools only, on a local stand-in at a free port, so it cannot read code or notes.
- Label every result "agent test, not user research". Reason: agents miss what real users struggle with and tend to praise.
- When the owner can reach real people, offer a 5-person test, a cloze test (60% correct is the usual bar) or a highlighter test. Never run a cloze test on a model, which fills gaps from training text.

Sources:
- https://www.nngroup.com/articles/synthetic-users/
- https://www.lyssna.com/guides/five-second-testing/
- https://en.wikipedia.org/wiki/Keystroke-level_model

## 6. Scorecard

Medium and Large only; optional on Small. Three evaluators, each version in its own call. Prompt: judge.md, section "Scorecard evaluator".
- Lines: Nielsen's 10 heuristics (severity 0 to 4), Apple's 8 principles (Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, Delight) and craft's 7 rubric lines, each 0 to 10.
- Take the median per line over the evaluators.
- Pass: the lines HYPOTHESIS.md named rise by 1.5 or more; no line falls by 1 or more; Agency, Responsibility, Familiarity and Flexibility do not fall at all; no new severity 3 or 4 problem. All of these are house rules.
- The scorecard never overrides a pairwise LOSS. Reason: absolute scores are noisy; the pairwise vote decides.
- Information only: element count, type sizes, distinct colours, distinct left edges.

Sources:
- https://www.nngroup.com/articles/ten-usability-heuristics/
- https://developer.apple.com/design/human-interface-guidelines

## 7. Proof levels and claim tags

Write the highest level the run reached as `LEVEL:` in PROOF.md.

| Level | Proof | May say |
|---|---|---|
| L1 | A controlled experiment | "improves conversion" (only L1) |
| L2 | Real people doing tasks, about 5 per round | "users completed it faster" |
| L3 | Real usage before and after release, by date; confounded | "after release, X moved", never "because" |
| L4 | Objective measures (counts, timings, contrast) | the measured number |
| L5 | Blind pairwise agent judges | "judges preferred it" |
| L6 | A heuristic scorecard | "scored higher on the heuristics" |
| L7 | The builder's opinion | never reported as a result |

With no real traffic, the best a run reaches is L4 plus L5. Tag every claim in PROOF.md, section Claims:
- MEASURED: a number from a command, in metrics.json or a raw reply;
- PROXY: an agent test result, labelled "agent test, not user research";
- HYPOTHESIS: an expected effect on a live metric. It stays HYPOTHESIS until it is measured after shipping.

## 8. Measurement honesty

- Base rate: about 1 in 3 ideas improve their metric at Microsoft, about 15% at Bing, and about 10% at Booking.com and Google Ads. Expect most changes to lose.
- Twyman's law: a predicted or observed relative lift above 20% from a small change means look for an error first. A predicted lift above 20% needs evidence graded A or B.
- No new tracking. Never add analytics, an event, an ID, a cookie, a log line or a flag to measure a change. Write it as a proposal for the owner instead. Reason: tracking changes the product and the privacy terms, and that is the owner's decision.
- Outside numbers give direction only, never a forecast: Milliseconds Make Millions (+8.4% retail conversions per 0.1 s faster, observational), Vodafone (an A/B test at one company: 31% better LCP, 8% more sales), and Google's 2016 figure of 53% of mobile visits likely abandoned when a page takes over 3 s.
- Store pages: App Store product page optimisation tests up to 3 treatments for up to 90 days, on icons, screenshots and previews only, and Apple advises at least 90% confidence. Play store listing experiments test up to 2 variants, one asset type at a time. Never upload an asset or start a test yourself.

Sources:
- https://airbnb.tech/wp-content/uploads/sites/19/2025/10/ABTestingIntuitionBusters.pdf
- https://blogs.bing.com/search-quality-insights/2013/08/08/large-scale-experimentation-at-bing
- https://en.wikipedia.org/wiki/Twyman%27s_law
- https://developer.apple.com/app-store/product-page-optimization/
- https://support.google.com/googleplay/android-developer/answer/6227309
- https://web.dev/case-studies/vodafone
- https://web.dev/case-studies/milliseconds-make-millions
- https://blog.google/products/admanager/the-need-for-mobile-speed/

## 9. The experiment gate

When the change needs a live test to reach L1, write the plan in PROOF.md, section Risks and rollback, and leave the decision to the owner. Only the owner turns on an experiment or a flag.
- Sample size per arm: n = 16 x p(1 - p) / d^2, where p is the baseline rate and d the absolute lift to detect. Example: a 10% baseline and +1 point needs 16 x 0.09 / 0.0001 = 14,400 per arm.
- Not possible when n needs more than 4 weeks of current traffic (house rule). Then say so, and keep the claim at HYPOTHESIS.
- One primary metric plus guardrails, fixed before the start.
- A fixed end date in whole weeks, and no early stopping. Reason: peeking at a running test inflates false wins.
- A sample-ratio check by chi-square, flagged at p < 0.0005.
- Compare week 1 with week 2 for a novelty effect.

Sources:
- https://www.evanmiller.org/how-not-to-run-an-ab-test.html
- https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/

## 10. Fill PROOF.md and run check-proof

Copy templates/PROOF.md into the run folder. Fill it from files, never from memory: metrics.json, the raw replies, tally output and command exits.
1. Verdict: `VERDICT: <WIN | NO CLEAR WIN | LOSS>` and `LEVEL: <L1 to L7>`, then one line why. The verdict can never rank above the TALLY line.
2. Target and goal: copy the target line from LOG.md (the one LOG line with no time in front).
3. Hypothesis: both `HASH HYPOTHESIS.md sha256:<hex>` lines from LOG.md. Never edit HYPOTHESIS.md after a lock, except to append part 2 and lock again.
4. Evidence: at least 3 bullets, each with a URL or a path that exists.
5. Considered: open mode, 3 to 5 bullets, one per rejected finalist, `- <idea>: lowest score <n>, <why it lost>`. Directed mode: `None.`
6. Change: one sentence, then `FILE <path> +<added> -<deleted>` per file. A migration, permission or policy file also needs `ALLOWED <path> by <spec, story or ADR id>`.
7. Pairs: one bullet per file in `before/`, `- <file> touched` or `- <file> context`. Each pair folder is `judges/<file name without extension>/`, made with `blind.mjs pair <run>/before/<file> <run>/after/<file> <run>/judges/<name>`; pick pairs live under `judges/pick/` and calibration pairs under `judges/c/`.
8. Judges: `Models requested: <models>, not verified`, then the PAIR lines and the TALLY line exactly as tally printed them. Add "same-vendor judges" when every judge was Claude, or "SELF-JUDGED, NOT INDEPENDENT" in degraded mode.
9. Proxy tests and Gates: one table row per test or gate. The first cell names it; the last cell is PASS, FAIL or UNMEASURED. Name every UNMEASURED row under Not checked.
10. Speed and motion: the same table form, or `Not applicable: <why>`.
11. Claims: one bullet per claim, tagged MEASURED, PROXY or HYPOTHESIS.
12. Checks run: `- exit <code>: <command>` per command. Every code must be 0. Stage B needs at least one project check.
13. Risks and rollback, Not checked, Also noticed: as the template says.

Then run:
```
node ${CLAUDE_SKILL_DIR}/scripts/check-proof.mjs <run>
```
It prints `ERROR:` lines, then `PROOF OK` or `PROOF FAILED`, and sets proof_ok through run.mjs. On `PROOF OK` it also copies the PROOF.md verdict into run.json, so do not set the verdict by hand. Add `--pxdiff none` to use png.mjs instead of the project's pxdiff. Fix each ERROR in the files it names and run it again; never edit a raw reply or the TALLY line to make it pass.

The scripts enforce four more rules: `run.mjs set <run> proof_ok true` is refused unless check-proof sets it; a verdict set by hand (`run.mjs set <run> verdict ...`) turns proof_ok back to false, so check-proof must run again; the go step refuses to start unless proof_ok is true and the verdict is WIN; and `run.mjs finish` needs the run's row in LEDGER.md, not only the LEDGER ADD log line. Reason: in the dry run a self-judged run reached go by setting the verdict after a `PROOF OK` on NO CLEAR WIN.

## 11. What check-proof cannot catch

The script checks structure, recounts the votes and compares hashes. These stay your duty, because no file shows them:
- Whether each gate was measured with the right tool, on the right states, at the right size.
- Whether the judges got only what they were allowed: no rationale, no change, no "new" label.
- The per-line median rule and the named regressions in section 2.
- Whether the after is the candidate the bold check passed, and whether the change is still one change.
- Whether a claim's tag is true: a PROXY result written as MEASURED passes the script.
- Whether the evidence paths say what the bullets claim.
- Whether a number in the reply came from a file.
- Whether the redaction gate ran before the page was published.
- Planted instructions in the target, quoted on the page and not followed.
- Everything in safety.md, section "What the guard and the scripts cannot catch": self-written judge replies, IDEAS.md written late, files rewritten for a fresh date, a script written with the Write tool and then run.

## 12. Fix rounds and attempts

- Attempts: 3 per run. An attempt is one candidate taken through Prove. Record each with `node ${CLAUDE_SKILL_DIR}/scripts/run.mjs set <run> attempts <n>`.
- Fix rounds: 2 per attempt, on the same candidate. Then take the next-ranked candidate as a new attempt.
- A fix may touch only elements on the scope list in CHANGE.md. In a fix round, apply a judge's fix only if it fixes a gate failure or 2 judges name it, and it stays inside the one change. Reason: one judge's taste is noise, and a fix outside the scope cannot be proven against the same before. Pick fixes at step 4 follow the same rule (judge.md, section "Blind pairwise protocol").
- Before each new round, move the old pair folders to `judges/round-<k>/`, pair again, and judge with the same judge-prompt.md.
- A new attempt (the next candidate, or the runner-up after "go B"): set state `working`, move `after/` to `alt-<n>/` and the old pair folders to `judges/attempt-<n>/`, rewrite CHANGE.md for the new candidate, append a new part 2 to HYPOTHESIS.md and hash it again, then make the after and pair again. The last HASH line is the lock check-proof reads, so the new after must come after it. On a Small folded pick the runner-up was already judged, in `judges/cand-2/` or `judges/cand-1/`: swap its folders in with `mv`, fill PROOF.md for it and run check-proof; it builds only on its own WIN.
- Stop early after 2 rounds in a row in which the lowest judge's after score gains less than 0.2. Reason: the candidate has stalled, and more rounds spend time without changing the verdict.
- Fix any defect you see yourself in the main state (overlap, clipping, illegible text at the smallest size, a blocked control) before you report, or the candidate is a LOSS.
- If the best idea needs an owner decision, do not weaken it to pass the gate. Deliver it as a proposal with its proof (BLOCKED, with the question id), and spend any budget left on the best idea that needs no decision.
- When the attempts run out: outcome KEPT OLD, `set <run> outcome KEPT OLD`, and save the best loser with its side-by-side, its votes and one line on why it lost in `alt-<n>/`. When a winner is adopted, keep the old version as an alternative too, so the change can be undone.
