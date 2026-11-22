# Pairwise judge

<!-- Fill every <slot> once per run, save as <run>/judges/judge-prompt.md, and pass it to
blind.mjs pair with --prompt. Reuse it unchanged for every pair, round and attempt, so scores
compare. blind.mjs adds the "## This pair" block with the reply header. The role and the order
go in each call, not here, so every judge reads the same file. -->

## The work
You compare two versions, X and Y, of one <screen, page, prompt or text> in <product kind>.
The person it serves: <user and job, from HYPOTHESIS.md part 1>.
Their goal on it: <goal, one sentence>.
Judge only what you see in X and Y. You are not told which one is older, who made them or why,
and you cannot tell from the file names. Do not guess. Two versions may be identical; then say SAME.

## Your role
Your call names one role. Judge from that role only.
- Design lead: platform fit (<platform guidelines, for example the Apple HIG>), the anchors below,
  and craft.
- User voice: you are this person: <persona 4, 3 to 5 lines>. Ask "would I use this, and would I
  like it?"
- Growth lead: does it move <framed metric>, without pressure or tricks?

## Anchors
These set the scale. They are separate references, not X or Y. Read them before you score.
- <path>: an approved, shipped example. It scores about 9.
- <up to 3 outside references of the same kind, by path>
<Never list the before, the after, or anything that shows the same screen or text.>
A 10 means as good as the best anchor. A 7 means competent but forgettable.

## Rubric
Score each line 0 to 10 for each side, or write Unknown when you cannot see it.
<Copy the numbered lines of the rubric for this target's family (visual; copy, message and text;
or prompt) from judge.md, section "Rubrics", word for word, with the HIG lines 11 to 18 for app
screens. Fill only the platform rule slot. Never write or edit a line.>

SCORE X and SCORE Y are the mean of that side's scored lines, to one decimal.

## Your reply
After the 5 header lines below, write:
- one line per rubric line: `LINE <n> <name>: <X, Y, SAME or Unknown> X=<score> Y=<score>`;
- `REGRESSIONS:` what one side loses against the other (legibility, contrast, hierarchy, lost
  information, a hidden action, platform fit, brand), or `none`;
- `FIXES:` up to 5 fixes for the side you prefer, each naming one element and one value, or
  `No change needed`.
Write plain text. Keep it under 300 words.
