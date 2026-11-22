# make-it-better: one bold, proven improvement

A Claude Code skill. Point it at something that already exists (an app screen or flow, a web or landing page, an admin panel, UI copy, a message, motion, speed, a design file or a prompt). It looks at the real thing, generates many ideas, picks one bold change, and proves it against the old version with blind judges and measurements. When the new version does not win, it keeps the old one and says so.

The loop and the checks are general. Project values live in one file per project, `references/project-<repo>.md`. This repository ships one for DriveIt.

## Install

Project level (recommended). The skill must sit at `.claude/skills/make-it-better/` in the checkout the session starts in:

```bash
git clone git@github.com:george-hutanu/make-it-better-skill.git /path/to/project/.claude/skills/make-it-better
```

User level: clone into `~/.claude/skills/make-it-better` and change the hook path in the frontmatter of `SKILL.md` to `"$HOME"/.claude/skills/make-it-better/scripts/guard-bash.sh`.

Start a new Claude Code session after installing. Update later with `git -C <skill folder> pull`.

## Requirements

- node 20 or later. No packages: every script uses only the standard library.
- A way to look at the target: a browser tool for web, a simulator or emulator for apps.
- Optional: `ffmpeg` and `cwebp` for the proof page media.

## Use

| Type | What happens |
|---|---|
| `/make-it-better the login screen` | Open mode: finds the biggest problem and proposes one bold change |
| `/make-it-better move the title above the image` | Directed mode: builds and proves that one change |
| `/make-it-better pricing page goal=conversion go` | Sets the goal; `go` allows the build after a proven win |
| `/make-it-better` | Uses the last surface the conversation worked on |
| `/make-it-better resume` | Continues the open run of this session |
| `/make-it-better status` | Prints open runs and the last ledger rows |

What to expect:

1. A target line and the frozen "before" captures within 10 to 15 minutes.
2. A private proof page: before and after, the judges' votes, what was measured and what is only expected.
3. For product code, one stop: "Reply go / go B / no". Nothing tracked changes before your go. For a prompt, doc or mock, a proven winner replaces the file in place and the old one is kept as the revert.
4. A final message of 5 lines at most: verdict, proof, link, what is not proven, next step.

A Small run takes about 20 to 30 minutes, a Large one up to 90, and uses fresh helper agents as judges.

## How it works

Eight steps, each ending at a gate: start, look, frame and lock, ideas, render and pick, prove, go stop, build, report.

- The hypothesis is hashed before any idea is written, so proof cannot be fitted afterwards.
- Judges are fresh agents that see two unlabelled versions in both orders. A vote that flips with the order is a tie.
- `scripts/check-proof.mjs` checks the run folder and prints `PROOF OK` or `PROOF FAILED`. Only it can mark the proof as passed.
- `scripts/guard-bash.sh` is a PreToolUse hook. While a run is open it blocks pushes to main, merges, deploys, sends and, before your go, commits and branches.

Run folders are kept outside the repository in `~/make-it-better/<repo>/<date>-<target>/` (set `MIB_HOME` to move them), with one `LEDGER.md` per repository.

## Layout

| Path | What it is |
|---|---|
| `SKILL.md` | The controller the agent reads first |
| `references/safety.md`, `look.md`, `ideas.md`, `bans.md`, `judge.md`, `prove.md`, `build.md`, `proof-pack.md` | The steps in detail |
| `references/a11y.md`, `conversion.md` | Floors and the conversion kit |
| `references/pb-*.md` | One playbook per target type |
| `references/project-driveit.md`, `project-driveit.guard` | DriveIt values and extra guard patterns. Copy and edit for another project |
| `references/examples.md` | One worked example per type |
| `templates/` | The run files and the proof page |
| `scripts/` | Run state, the guard, proof checks, blind pairing and tally, PNG reader, SMS counter |
| `evals/` | 13 behaviour cases and a checker |

## Check the skill itself

```bash
bash scripts/self-test.sh
```

```bash
node evals/check-run.mjs --self-test
```

They end with `SELFTEST OK` and `SELF-TEST OK`. Neither touches a remote, a device or a deployed service. `evals/README.md` explains how to run the behaviour cases in a scratch copy.

## Known limits

- The scripts cannot tell whether a judge reply was written by a real fresh agent. That stays the agent's duty and is stated in `references/safety.md`.
- The guard reads Bash commands only. It does not see file edits or commands built in unusual ways.
- The guard hook and the `allowed-tools` grants were tested with the scripts' own tests, not yet inside a live session.
- Results from judges are a proxy. Real conversion is never claimed without real traffic.
- The 13 behaviour evals are written but have not been run old against new.

Version 2.0.0. Version 1 was an 11-line prompt, kept in `evals/v1-SKILL.md`.
