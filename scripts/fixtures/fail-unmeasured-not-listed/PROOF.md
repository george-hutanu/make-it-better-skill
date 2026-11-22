# PROOF: fixture
## Verdict
VERDICT: WIN
## Target and goal
fixture home, app, look, Small
## Hypothesis
HYPOTHESIS.md
## Evidence
- E1 before/home-ideal.png
- E2 https://developer.apple.com/design
- E3 ./LOG.md
## Considered
- Card
- Banner
- Badge
## Change
FILE apps/ios/Home.swift +12 -4
## Pairs
- home-ideal.png touched
- home-empty.png context
## Judges
TALLY WIN touched=1 won=1 lost=0 tied=0
## Proxy tests
None.
## Gates
| Gate | Result |
|---|---|
| contrast | PASS |
| largest text | UNMEASURED |
## Speed and motion
None.
## Claims
- PROXY: taps 3 to 1
## Checks run
- exit 0: pnpm format:check
## Risks and rollback
None.
## Not checked
None.
## Also noticed
None.
