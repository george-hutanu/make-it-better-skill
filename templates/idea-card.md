# Idea card

One card per idea. The body (Title to Risk) is 40 to 80 words. Ideators return the same fields as JSON in their own file. Scorers read the body (Title to Risk); judges see only the renders, never the card.

```
ID: I-<nn>    Lens: <1-12 name>    Persona: P<1-3>    Ref: R<nn> | none    Blind: yes | no
Title: <15 words or fewer>
Mechanism: <what changes> so that <user effect>
Before -> After: <what the user sees and does now> -> <what they see and do after>
Problem: P1 | P2 | P3
Evidence: E<n>[, E<n>] | speculative (Evidence score at most 2)
Why it is not obvious: <one sentence; name the obvious idea it beats> | obvious: <why it has not been done already>
Metric or feeling it moves: <one>
Bold tests passed (predicted): 1 changes-what | 2 fixes P1/P2 | 3 fresh agent names it or steps fall by 1+
Scale: structural | simplify | focal    Removes or merges: yes | no
Ladder rung: 1 re-weight | 2 recompose | 3 reuse | 4 extend (proposal only)
Door type: two-way | one-way (proposal only)    Diff estimate: <files>, <lines>
Typicality: <0 to 1; aim below 0.10>
Risk: <one line>

Filters: bans <pass | hit: item> | floors <pass | fail> | persona filter <pass | row> | gates <pass | parked: needs Q-id>
Rubric (1-5 each)  scorer 1: Impact <n> Evidence <n> Novelty <n> Fit <n> Feasibility <n> = <total>/50
                   scorer 2 (Medium, Large): Impact <n> Evidence <n> Novelty <n> Fit <n> Feasibility <n> = <total>/50
Total used: <n>/50 (the lower of two, or the one on Small)    Obvious set: yes | no
Refuter verdict: keep | kill | needs-owner | not run    Reply: judges/refuter/raw-<n>.txt
```

Totals: Impact x4 + Evidence x2 + Novelty x1 + Fit x2 + Feasibility x1. An obvious card is taken forward only when no other finalist reaches its Impact score.
