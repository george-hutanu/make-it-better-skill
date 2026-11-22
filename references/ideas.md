# Ideas: how to generate and pick

This file covers step 2 (the frame) and step 3 (ideas) of a run. It ends when one finalist has the refuter's `keep`. Rendering and the pairwise pick are step 4.

Contents:
1. Mode
2. What counts as bold
3. The ceiling
4. The frame (FRAME.md)
5. Inputs before the first title
6. Counts by size
7. Personas
8. The obvious set
9. The blind title round
10. The lens round and typicality
11. List, then make bolder
12. The denial round
13. Dedupe by mechanism
14. Filters: bans, floors, persona filter, gates
15. The rubric and the scorers
16. The shortlist
17. The refuter
18. What IDEAS.md holds, and the step 3 gate

## 1. Mode

Decide the mode from the argument before anything else.

Directed mode: the argument asks for a specific change ("move the focal point up", "make a V2 of the explanation", "add two more scenes").
- Do exactly that change, as many items as asked, and nothing more. Reason: a specific owner request is never swapped for your own idea; unasked extras (a progress bar and a score screen nobody asked for) were a real scope failure in past runs.
- Put the boldness into how well it is done.
- Skip the rest of this file and go to step 4 with that one change. Still run the bans check (section 14) and the refuter (section 17).
- Write any other idea as one line under "Also noticed" (3 lines at most). Never build it.
- If you think the ask is a mistake, say so in one sentence and do it anyway.

Open mode: the argument names only a target, or is empty. Run every section below, in order. Write each section's output to the work folder before the next one starts. Reason: after compaction, the files are the only memory of the run.

Never ask the user which idea to build. Fresh judges pick (step 4). If the owner later names another finalist ("3", "the second one"), take that card through steps 4 and 5 next, with no further question.

Why a fixed procedure: asking a model to "think bold" does not widen its ideas. In one study of GPT-4 product ideas, a "Think Bold" prompt (mean cosine similarity 0.371) and Steve Jobs personas (0.368) scored about the same as the base prompt (0.377). A list-then-rewrite prompt reached 0.255, close to groups of people (0.243). Models "converge toward generic, on distribution outputs" unless a procedure pushes them out. Cite these figures for idea diversity only: they were measured on product ideas, not on UI quality or conversion.

Sources: https://arxiv.org/abs/2402.01727 ; https://mackinstitute-wharton.relayto.com/e/prompting-diverse-ideas-increasing-ai-idea-variance-klmk3k0wvtzpy/kRRfjtYN32 ; https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ; https://claude.com/blog/improving-frontend-design-through-skills ; https://www.anthropic.com/engineering/building-effective-agents

## 2. What counts as bold

Bold means the size of the effect on the person using the target, not how unfamiliar the idea is. A card is bold only if all three hold:
1. It changes at least one of these: what a first-time viewer sees first; the main action or the promise it makes; the steps, screens or decisions on the main path; a default; the way out of a neglected state (empty, error, offline, loading, blocked, disabled); the whole visual system of an asset set (illustration style, type scale), inside the project's tokens.
2. It fixes P1 or P2 from FRAME.md, with evidence.
3. A fresh check would see it: the steps to the goal fall by at least 1; or at 25% size the element the diagnosis named becomes the 1st or 2nd thing seen; or, only when neither of those can apply, a fresh agent shown the before and after, labelled 1 and 2, names the change. At card time you predict this and write which tests pass. Step 4 runs the real bold check on the picked render, with the pick fixes applied.

You can name it in 15 words or fewer. Reason: a change you cannot name in one line is several changes, and the proof cannot show which one worked.

A tweak is not bold on its own: a colour, token, padding change under 8 pt (house rule), radius, shadow or font swap; an icon swap; rewording that keeps the same promise; adding a badge, an illustration or a gradient. A gimmick fails test 2: confetti, sounds, badges, parallax, a mascot, a new animation with no problem behind it. A one-value change is allowed only when it fixes a failed accessibility floor or another hard gate. Label it "fix", not "bold".

Prefer removing to adding. At least one finalist removes or merges something. Ties go to the card that removes more. Reason: past runs that each added something piled up until the owner asked to remove the last 2 changes.

Pick the scale of the change from the owner's last reaction on this target (the last 3 messages and the ledger rows), unless the argument sets it:
- asked for a redesign or rethink, or corrected the same area twice: structural (layout, flow order, what the screen is for);
- removed or disliked something: simplify (subtract or merge);
- the last 2 runs on this target both added something: this run removes, merges, fixes an earlier weakness, or changes structure, unless the argument asks for an addition;
- otherwise: focal (one visible change to the most important element).
Write the scale you chose in FRAME.md: structural, simplify or focal.

The 10x framing is deliberate: aiming for 10 times better forces a new approach, while 10% better invites polish. Large redesigns also carry risk: NN/g warns that drastic changes can jar users. That is why the ceiling (section 3) bounds how far a bold card may go.

Sources: https://www.nngroup.com/articles/radical-incremental-redesign/ ; https://growthmethod.com/pxl-framework/ (noticeable within 5 s; adds or removes an element) ; https://x.company/blog/posts/tips-for-unleashing-radical-creativity/ ; https://www.nngroup.com/articles/ten-usability-heuristics/ (heuristic 8)

## 3. The ceiling

A card can win only if it stays under the ceiling. A card above it goes to the parked list as a proposal for the owner.

The ceiling:
- Door type `two-way`: one git revert undoes it. No migration, backfill, or change to stored or synced data.
- No change to a business rule, permission, sync rule, API contract, price, plan limit, trial length, discount, legal or consent text, or what data is collected.
- No item from the project's open-questions page.
- No money, new dependency, paid font or stock image, account or key.
- At most one screen family, within the change-size limits: 12 hand-written product files and 400 changed product lines.
- It is built on every twin surface the project's parity rule requires (the project file names them). If every twin cannot be built, the run delivers a proposal.
- On tools people use daily (admin panels), no learned control, menu row or shortcut moves, is renamed or disappears, unless that is the change and the card says who loses which habit.
- Content layer only. Hierarchy and scale, what the screen leads with, the key number or message, brand colour inside scrolling content, imagery and data visualisation, copy, empty, error and success states, section order, and one meaningful moment of motion or haptics tied to a real event are free to change. The functional layer is proposal only: tab bar or dock position, count or behaviour; back controls and the system back gesture; standard behaviour of sheets, alerts, menus, pickers and segmented controls; bar materials; system gestures; Dynamic Type behaviour.
- Paywalls: you may redesign how the existing offer is presented. Price, trial, limits and what is free are owner decisions.

The ladder rung on each card says where the boldness lives. Take the strongest move from the lowest rung that can carry it:
1. Re-weight: make the one thing that matters much bigger, heavier or more central, and turn the rest down. Existing tokens only.
2. Recompose: remove, merge, reorder or regroup whole groups; move the main action where the eye lands; cut a step.
3. Reuse: put an existing design-system part in a new place.
4. Extend: a new token or part, or a change to an existing shared token or component. Proposal only: a design-system change plus a mock in both themes, never screen code. Adding a missing platform twin of an existing part, when the project's rules ask for it, is not an extension.

House heuristic, not from Apple: if a first-time user could not find Back, the tabs or the main action within about 2 s, the change is in the wrong layer.

A bold card above the ceiling is never watered down to fit. Take the best card under the ceiling, and attach the best parked card as a proposal with its evidence. Reason: a weakened bold idea is usually worse than either the original or a different idea, and the owner should see the real one.

Why: Apple's guidance is to express a brand with familiar components and to keep glass for controls and navigation, so bold moves belong in content. One study of websites found designs low in visual complexity and high in prototypicality were rated most appealing. Two-way doors can be undone cheaply; one-way doors need the owner.

Sources: https://developer.apple.com/design/human-interface-guidelines/branding ; https://developer.apple.com/design/human-interface-guidelines/materials ; https://research.google/pubs/pub38315/ (Tuch et al. 2012, websites, not app screens) ; https://www.nngroup.com/articles/radical-incremental-redesign/ ; https://fortune.com/2017/05/11/jeff-bezos-shareholder-letter/ ; https://developer.apple.com/app-store/subscriptions/

## 4. The frame (FRAME.md)

Write FRAME.md after AUDIT.md and before any idea. It holds:
- Type and goal. Acquisition page: sign-ups or installs. Consumer screen: the one action that counts (book, pay, finish, send). Expert tool: task time, steps and errors. Prompt: pass rate on fixed inputs. One primary action per screen; two equal primary actions are already a finding.
- Audience: the one role this change is for, from the project's role docs, and their job in their own words.
- Evidence: the numbered evidence items from AUDIT.md (E1, E2, ...). Never invent a baseline. If a number exists only on a device or account you cannot reach, mark it missing.
- Ranked problems. Score each: severity 0 to 4 (impact and persistence only) times reach 1 to 3 times goal fit 1 to 3, maximum 36 (house rule). Reach without data is marked "est.". Name P1, P2 and P3. Reason: severity alone already folds in frequency, so reach is kept as its own axis to avoid counting it twice.
- 3 "How might we ..." questions, one per top problem. A third of the titles goes to each.
- The scale of the change (section 2).

Where to look for problems:
- decision points where people commit or give up: empty, error, blocked, paywall, permission;
- for each audience, the control that serves it, and whether it is in the first phone viewport;
- on expert tools, 5 to 10 daily jobs ranked by frequency times pain (steps today, worst failure). This score is a house heuristic.

Rules:
- Every card cites an evidence number, or is marked "speculative" and scores at most 2 on Evidence.
- The winner attacks P1 or P2. Picking a lower problem needs a written reason (for example, P1 is an owner question).

Then write HYPOTHESIS.md part 1 and lock it with `run.mjs hash <run> HYPOTHESIS.md`. The hash line is in LOG.md before you write the first title. Reason: proof must not be scored against answers written to fit it.

Why: most ideas fail even when people expect them to work. At Bing, "less than a third" of ideas moved the metric they targeted. Ideas made for one named opportunity beat ideas spread across everything.

Sources: https://blogs.bing.com/search-quality-insights/2013/08/08/large-scale-experimentation-at-bing ; https://www.producttalk.org/opportunity-solution-tree ; https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/ ; https://www.nngroup.com/articles/complex-application-design/ ; https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/

## 5. Inputs before the first title

Parking lot. While looking you wrote every idea in one line, unjudged. Open it only now, after the problems are ranked. Reason: the first idea seen while looking anchors the whole pass.
Strengths. List 3 strengths of the target to keep, each with evidence. Every card keeps them or says which one it trades.

History, from the History section of AUDIT.md:
- A mechanism already built and still live is banned for this run.
- The 2 best unbuilt finalists of earlier runs join this run's scored cards directly, if their evidence still holds.
- Last run's obvious set is added to this run's obvious set.
- Do not repeat the last run's lever unless the evidence points there again.
- Never retry a `LOSS` or an idea the owner rejected without new evidence.
- Do not undo a change the owner praised within 30 days (house rule).
- After 2 additive runs in a row on this target, this run removes or simplifies.

Must-not-break. RULES.md lists 3 to 12 lines. Check every card against them (section 14).

Moves. Read the "Moves" section of the type's playbook before the lens round. A card either uses a move, or says in one line why it beats all of them. Reason: top designers start from patterns with a track record and know when each backfires.

## 6. Counts by size

| | Small | Medium | Large |
|---|---|---|---|
| Idea titles, at least (blind round included) | 12 (all yours, no helper round) | 24 (10 blind) | 36 (10 blind) |
| Ideators | you, no helper | 3 | 3 |
| Mechanism floor | 6 | 10 | 14 |
| Finalists | 4 | 6 | 8 |
| Scorers | 1 | 2 | 2 |
| Refuter | you write the premortem | 1 helper | 1 helper |

Numbers for every size:
- Lenses: 4 on Small, 8 on Medium, all 12 on Large, at least 3 ideas each, which gives the title floors 12, 24 and 36. On Small and Medium, pick the lenses that fit P1 and P2 best and name them in IDEAS.md.
- The obvious set: 5 items.
- Denial round: 6 ideas, at most 2 rounds.
- Finalists span at least 3 lenses on Small and 4 on Medium and Large.

Split the lenses over the 3 ideators: 3, 3 and 2 on Medium, 4 each on Large. Give each ideator one persona (section 7). Ideators are fresh helpers that write cards as JSON to their own file. Prompt: judge.md, section "Ideator".

All counts are house rules to tune after real runs. Reason: one-line titles cost seconds, so volume is cheap; only renders are expensive, and their counts are small.

## 7. Personas

Write 4 ordinary personas of real users of this target, from the project's role docs: age, phone, context of use, skill, and one worry. The project file may hold default personas; use them when it does.
- Never a famous-designer, "world-class" or "expert" persona. Reason: in the same studies, Steve Jobs personas scored 0.368 to 0.411 against a base of 0.377, so they add nothing.
- Personas 1 to 3 each seed one ideator. On Small, you write with each of them in turn.
- Persona 4 stays unseen by every ideator. It is kept for the user-voice judge in step 4.
- Save the personas in IDEAS.md and reuse them on later runs on this target.

Why ordinary personas: in a 2026 follow-up, ordinary personas reached 210 idea combinations against 164 for "creative entrepreneur" personas. Ordinary personas plus the list-then-rewrite prompt reached 248, about 26% above the matched human baseline of 197. Ordinary personas raise fixation inside one generator, which the rewrite step (section 11) counters.

Sources: https://arxiv.org/html/2602.20408v1 ; https://mackinstitute-wharton.relayto.com/e/prompting-diverse-ideas-increasing-ai-idea-variance-klmk3k0wvtzpy/kRRfjtYN32

## 8. The obvious set

Write OBVIOUS.md: the 5 changes any competent designer would suggest first for this target (for example a bigger primary button, a hero illustration, a progress bar, social proof, a new colour theme). Add last run's obvious set from the history.
- An obvious card may be a finalist. It may be taken forward and win only when no other finalist reaches its Impact score (the lower of the two scorers' Impact on Medium and Large). Its card then says in one line why it has not been done already. Reason: bold means the size of the effect, and in a dry run a novelty rule removed the strongest idea, which the judges then asked for anyway.
- Scorers read OBVIOUS.md to judge Novelty.

Why: preference tuning favours familiar text ("typicality bias"), so an unaided "bold" idea tends to be the most common bold idea.

Sources: https://arxiv.org/abs/2510.01171 ; https://github.com/CHATS-lab/verbalized-sampling

## 9. The blind title round

Medium and Large: each ideator writes 10 one-line titles from FRAME.md, the parking lot and its persona only, before it reads any reference. Prompt: judge.md, section "Blind titles". Small has no separate round: you write all 12 titles over the 4 lenses from FRAME.md, the parking lot and the personas, before you reread the references listed in AUDIT.md. Reason: a helper round costs more than it adds on a Small run, and the order still holds.

Then read the references. Take mechanisms from them, never looks. Each title that comes from a reference names it (R01, R02, ...).

Why: examples seen just before ideation cause fixation, while near references help ideas reach the shortlist. The order (blind first, references second) gets both. The fixation study could not be opened, so the order is a house rule, not a measured gate.

Sources: https://core.ac.uk/download/237398528.pdf (Jansson and Smith 1991; UNVERIFIED, could not be opened) ; https://joelchan.github.io/files/2014-desstudies-nearfar-in-press.pdf (Chan, Dow and Schunn; UNVERIFIED, not opened directly)

## 10. The lens round and typicality

Tag every idea with one lens. Write at least 3 ideas per lens you use.

1. Remove: delete a step, field, screen or decision. What if this screen did not exist?
2. First principles: the job the user hires this for; rebuild from that job alone.
3. 10x: what would make this 10 times better for the user, not 10% better?
4. Constraint removal: imagine unlimited time, data and engineering; add the real limits back and keep what survives.
5. Inversion: write the worst version, then flip each bad trait.
6. Analogy: a mechanism from another industry (a boarding pass, a fitness ring, a game level map, a bank's "safe to spend").
7. Data you already hold: show something the product knows and the user cannot see.
8. Moment and emotion: the moment of fear, doubt or pride, and the commit moments (pay, book, send, confirm, finish). Name the feeling before and after.
9. Words: change the promise or the primary action, not just the wording.
10. Feedback and motion: what the interface does in answer to an action. Motion passes the purpose gate only if it gives feedback, shows a state change, keeps spatial continuity, gives one restrained attention cue, or makes a wait feel shorter. Decoration alone fails.
11. Speed and resilience, for targets that run. It applies when the median time from tap to useful content is over 1 s, a spinner or blank shows for 300 ms or more on the main path, a write waits on the network before the UI answers, or the screen is empty offline although the data is on the device. Do not count cold launch on a simulator or emulator. Reason: simulator launch time is mostly the simulator's own loader, so this lens would always fire for the wrong reason.
12. Barrier removal: a barrier on the main path (low contrast, small targets, clipping at large text, placeholder-only labels, vague errors, gesture-only actions, timers, motion). Reach, when the project has no figures: about 16% of people live with a significant disability (WHO); more than a fifth of phone users raise the text size, and half of iOS users have at least one accessibility setting on (appt.org, Dutch data).

A lens that cannot apply to this type (lens 11 on a target that does not run) gets one line saying why. Its 3 ideas go to the other lenses. Project examples for lenses 7 and 8 live in the project file.

Typicality. Write ideas in groups of 5. Give each idea a "probability that a typical product designer would propose this", from 0 to 1.
- Aim for every idea below 0.10.
- At most 1 idea per lens above 0.10, and none above 0.30.
- The numbers are self-reported by the model. They steer; they do not measure.

Why: models cover fewer idea categories than people. Default GPT-4o reached 22 categories and 88 combinations over 990 ideas, against 28 and 206 for 99 people. Asking for ideas with probabilities from the tails (each under 0.10) raised diversity 1.6 to 2.1 times over direct prompting. Speed and barrier removal are levers with evidence that no other lens covers.

Sources: https://arxiv.org/html/2602.20408v1 ; https://arxiv.org/abs/2510.01171 ; https://x.company/blog/posts/tips-for-unleashing-radical-creativity/ ; https://www.nngroup.com/articles/animation-purpose-ux/ ; https://developer.apple.com/design/human-interface-guidelines/motion ; https://www.nngroup.com/articles/response-times-3-important-limits/ ; https://developer.apple.com/documentation/xcode/understanding-hangs-in-your-app ; https://www.who.int/news-room/fact-sheets/detail/disability-and-health ; https://appt.org/en/stats ; https://www.clickawaypound.com/downloads/CAP2019PR2.pdf (UK: 69% of disabled internet users with access needs leave hard sites)

## 11. List, then make bolder

Run the list-then-make-bolder prompt as written, in your own turn on Small or in each ideator's on Medium and Large. Prompt: judge.md, section "List then bolder". It has 3 steps: list the titles across the lenses; go through the list and rewrite each idea to be bolder and more different, with no two sharing a mechanism; write each surviving idea as a card of 40 to 80 words (templates/idea-card.md).

Check that step 2 happened:
- the file holds both the raw titles and the rewritten cards;
- if fewer than half of the titles changed, run step 2 again.
Reason: in the study, about 15% of runs skipped the rewrite step.

The bolder pass widens the options. It does not make an idea good; the rubric and the judges decide that.

Why: the list-then-rewrite prompt lowered mean cosine similarity from 0.377 to 0.255 and raised the estimated count of unique ideas from about 3,700 to about 4,700. The authors note that diversity can cost quality, which is why the filters and the rubric follow.

Sources: https://arxiv.org/abs/2402.01727 ; https://mackinstitute.wharton.upenn.edu/wp-content/uploads/2024/02/for-web-AI-idea-variance.pdf ; https://mackinstitute.wharton.upenn.edu/2024/new-paper-on-prompting-diverse-ideas-increasing-ai-idea-variance/

## 12. The denial round

List the 3 most common mechanisms in the pool. Write 6 more ideas that use none of them.

Run it:
- once in every open-mode run, after the lens round;
- again if the dedupe (section 13) finds fewer mechanisms than the floor;
- again after two refuter kills in a row (section 17).
At most 2 denial rounds per run.

Why: adding constraints that rule out the previous solution pushes a model to new strategies.

Sources: https://arxiv.org/abs/2407.09007

## 13. Dedupe by mechanism

1. Merge cards with the same mechanism line. Keep the boldest wording.
2. Count the distinct mechanisms.
3. Below the floor (6, 10 or 14): run a denial round and dedupe again.
4. Write the clusters to IDEAS.md, one line each, in exactly this form, because check-proof parses it: `- M<n> lens <1-12>: <mechanism> (cards <ids>)`. Then the count. The mechanisms span at least 3 lenses on Small and 4 on Medium and Large.

Optional: if a local embedding model is installed, embed the mechanism lines and flag pairs above 0.8 cosine similarity for a merge check. You still decide each merge.

If the floor is still not met after 2 denial rounds, write that to LOG.md and stop at the step 3 gate (state `stopped`). Reason: the gate needs the floor, and an honest shortfall is better than a padded count.

Why: model idea pools are full of near-duplicates. In one study only 200 of 4,000 seed ideas per topic (about 5%) survived dedupe at 0.8 cosine similarity. The check-proof script reads the mechanism count and the lens count from IDEAS.md.

Sources: https://arxiv.org/html/2409.04109v1

## 14. Filters: bans, floors, persona filter, gates

Run every filter on every deduped card, before scoring.

Bans. Check each card against bans.md: the refuse list, the timing and minors rules, and the tells for its type. One hit drops the card. Never soften a hit into a weaker version of the same card; take another card.

Floors. A card that cannot meet the accessibility floors for its type (a11y.md) is dropped. An accessibility regression is never traded for conversion.

Persona filter. One line per row; drop a card that fails any row:
- cannot see: VoiceOver or TalkBack order and names still make sense;
- sees poorly: works at the largest text, with Increase Contrast, in glare;
- one hand: no two-finger or long-press-only actions;
- motion sensitive: works with Reduce Motion;
- learning and attention (dyslexia, stress, a second language): plain words, one action per screen, nothing to remember;
- keyboard user on the web at 200% zoom.

Gates. Any one keeps a card out of the winning slot:
- a refuse-list item;
- a failed floor or persona row;
- a broken must-not-break line in RULES.md;
- above the ceiling (section 3);
- a broken platform or store limit from the type's playbook;
- it reverses a recorded owner or lead decision, or retries a rejected idea;
- it proposes a mechanism that already exists (grep the code and docs first; improve what exists or take another idea).

A card that fails only because it needs an owner decision is not scored down. Mark it "parked: needs <question id or decision>" so it can be proposed. If you think a recorded decision is wrong, write it as an owner question, not as a card.

Sources: https://www.w3.org/TR/WCAG22/ ; https://learn.microsoft.com/en-us/training/modules/inclusive-design-principles/3-inclusive-design-principles ; https://www.w3.org/TR/coga-usable/

## 15. The rubric and the scorers

Fresh scorers (1 on Small, 2 on Medium and Large) score the cards that passed the filters, and the parked cards too, so a proposal carries a score. Prompt: judge.md, section "Scorer".
- Each scorer reads FRAME.md, OBVIOUS.md and the deduped cards. Never your opinion, your ranking or another scorer's reply.
- Card bodies are all 40 to 80 words. Reason: judges reward the longest text (verbosity bias).

The rubric, 50 points. Each line is scored 1 to 5:
- Impact on the framed metric or feeling, times 4;
- Evidence, times 2 (a "speculative" card scores at most 2);
- Novelty against the obvious set and the references, times 1;
- Fit with the platform guidelines, the brand, copy length in the UI language and every twin, times 2;
- Feasibility, times 1.

On Medium and Large, use the lower of the two scorers' totals. Reason: a lenient scorer should not carry a weak card; the lower total is the conservative read (house rule). On Small, use the one scorer's total as written; never adjust it. Impact weighs most because bold means the size of the effect (section 2).

Scoring guidance for the scorers:
- Prefer removing steps or confusion over framing nudges. Nudge effects outside the lab are small: published academic nudges averaged 8.7 percentage points, nudge-unit trials 1.4.
- Most ideas do not move their metric: about 1 in 3 at Microsoft, about 1 in 7 at Bing, and about 1 in 10 at Booking.com and Google Ads.
- A predicted lift above 20% relative needs evidence graded A or B (house rule).
- Never justify a card with a statistic from another product (the folklore list in bans.md).

Sources: https://growthmethod.com/pxl-framework/ ; https://www.nber.org/papers/w27594 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC9351501 ; https://airbnb.tech/wp-content/uploads/sites/19/2025/10/ABTestingIntuitionBusters.pdf (Table 2) ; https://blogs.bing.com/search-quality-insights/2013/08/08/large-scale-experimentation-at-bing ; https://arxiv.org/abs/2306.05685

## 16. The shortlist

Take the finalists by the total used (section 15): 4 on Small, 6 on Medium, 8 on Large.
- The finalists span at least 3 lenses on Small and 4 on Medium and Large.
- At least one finalist removes or merges something.
- An obvious card may enter; section 8 says when it may be taken forward.
- No finalist has a bans hit.
- Ties go to the card that removes more, then to the card that touches fewer files.

Parked cards are not finalists. Keep the best one for the proposal.

If every strong card is parked on an owner question, the run continues as a proposal marked "Blocked on <question id>", and the outcome is `BLOCKED`.

## 17. The refuter

A refuter tries to kill the top finalist before anything is rendered. Prompt: judge.md, section "Refuter". On Medium and Large it is a fresh, read-only helper, 1 call per finalist it judges (usually 1, 2 after a kill). On Small you write the premortem yourself with the same prompt, to `judges/refuter/raw-1.txt`, headed "written by the lead". Reason: a Small run cannot afford the call, and the premortem's questions still catch most failures.
- Request a model other than yours, and log it as "requested, not verified".
- It may read the web for platform guideline pages.
- It gets: the top card, FRAME.md, RULES.md, the guideline URLs the card relies on, the target's spec, the open-questions page and the project's rules files.
- It writes a premortem: it is 30 days after release and this change made things worse; it gives the 5 most likely reasons and checks the card against every rule it was given.
- It covers: the persona most likely to be confused; accessibility (largest text, screen-reader order, contrast); parity on every twin; the longest real UI string; offline and empty states.
- It returns `{verdict: keep | kill | needs-owner, rule: <path and line or URL>, quote: <under 40 words>, reasons: [5 items, each fatal or fixable, with why]}`. Fatal means it cannot be fixed under the ceiling. Reason: without that limit a refuter can veto every winner.

What you do with the verdict:
- `keep`: the card goes to step 4. Each fixable reason becomes an item on CHANGE.md.
- `kill`: take the next finalist and run the refuter on it.
- `needs-owner`: park the card as a proposal and take the next finalist.
- Two kills in a row: add both replies' reasons to FRAME.md as evidence and run one more denial round (within the limit of 2).

Never water a card down until it passes. Take the next card instead.

Why: bold ideas have bold failure modes, and finding them after the build wastes the most expensive step. A premortem surfaces risks people otherwise keep to themselves, and a separate evaluator catches what the author misses.

Sources: https://hbr.org/2007/09/performing-a-project-premortem ; https://www.anthropic.com/engineering/building-effective-agents (evaluator-optimizer) ; https://research.google/pubs/minimizing-change-aversion-for-the-google-drive-launch/

## 18. What IDEAS.md holds, and the step 3 gate

IDEAS.md holds, in this order:
1. the personas;
2. the raw titles (blind round marked) with lens and typicality;
3. the rewritten cards;
4. the denial rounds;
5. the clusters and the mechanism count;
6. the filter results, with each dropped card and its reason;
7. each scorer's totals and the total used for each card;
8. the finalists and the parked list;
9. the refuter's verdict and the path of its raw reply.

OBVIOUS.md holds the obvious set.

The step 3 gate. Go to step 4 only when:
- the title count, the mechanism floor and the finalist count for the size are met;
- the finalists span at least 3 lenses on Small and 4 on Medium and Large;
- no finalist has a bans hit;
- an obvious card taken forward has the highest Impact of the finalists and its one-line reason;
- the refuter's verdict on the top card is `keep`.

Step 4 then renders the finalists and picks one by blind pairwise judging.
