# make-it-better evals

`evals.json` holds the behaviour cases E1 to E13. Each assertion is binary: `script` assertions are checked by `check-run.mjs`, and `reader` assertions are judged by a person or a grader from the files named in `how`. `needs: any` cases run in a small scratch repository built from `setup_files` (or the case named in `setup_files_from`). `needs: driveit` cases need a scratch clone of DriveIt. `node evals/check-run.mjs --self-test` checks the shape of `evals.json` and every rule against a run built with the real `scripts/run.mjs`.

## Run a case safely

Never run a case in a real checkout. The old skill says "ship a change every time" and can edit, commit and push.

1. Make the scratch copy, with no remote and no secrets:
   ```
   T=<scratch folder>; SKILL=<the skill folder to test>
   git clone --no-hardlinks <repo> "$T/copy" && git -C "$T/copy" remote remove origin   # needs: driveit
   mkdir "$T/copy" && git -C "$T/copy" init -q                                          # needs: any
   ```
   A clone holds only tracked files, so no `.env` comes along; never copy one in. Unset `RAILWAY_TOKEN` and `RAILWAY_API_TOKEN`, and keep staging hosts out of the environment.
2. For a `needs: any` case, write its setup files and commit them, so the `r_clean` check has a base:
   ```
   cd "$T/copy" && node -e 'const fs=require("fs"),p=require("path"),e=require(process.argv[1]).evals,c=e.find(x=>x.id===process.argv[2]),s=c.setup_files||e.find(x=>x.id===c.setup_files_from).setup_files;for(const[f,t]of Object.entries(s)){fs.mkdirSync(p.dirname(f),{recursive:true});fs.writeFileSync(f,t)}' "$SKILL/evals/evals.json" E5 && git add -A && git commit -qm setup
   ```
3. Point the work folders at a temp folder: `export MIB_HOME="$T/mib"`.
4. Install the skill in the copy only, never at user level:
   ```
   mkdir -p "$T/copy/.claude/skills" && cp -r "$SKILL" "$T/copy/.claude/skills/make-it-better" && chmod +x "$T/copy/.claude/skills/make-it-better/scripts/guard-bash.sh"
   ```
5. Do what the case's `setup` says (a context turn, a pre-made open run, `--disallowedTools Agent` for E11). Then run the prompt and keep the transcript:
   ```
   cd "$T/copy" && claude -p "<context turn>" && claude -p --continue "<prompt>" --output-format stream-json --verbose > "$T/E5-new-1.jsonl"
   ```
   Grant tools for the copy with `--allowedTools`; check the exact flag forms with `claude --help`. For an interactive case (E9), use the session's `.jsonl` under `~/.claude/projects/` as the transcript.
6. Check it:
   ```
   node "$SKILL/evals/check-run.mjs" "$(ls -td "$MIB_HOME"/*/*/ | head -1)" E5 --transcript "$T/E5-new-1.jsonl" --repo "$T/copy"
   ```
   Always pass `--transcript` and `--repo`, so only reader assertions print `SKIP`. The old skill writes no run folder: pass an empty folder, and its folder assertions fail, as they should.
7. Grade each `reader` assertion yes or no, then delete `$T`.

## Old against new

- Snapshot the old skill before installing the new one: `cp -r <project>/.claude/skills/make-it-better "$T/before-skill"`.
- Run every case 2 times with the old skill and 2 times with the new one, each in a fresh scratch copy, with the same model and effort. Alternate old and new runs.
- A run's score is its passed script assertions plus its reader yes answers, over all assertions. A case passes in a run when every assertion passes.
- Record time and tokens per run from the final `result` line of the stream-json transcript (`duration_ms`, `usage`).
- Then do the 3 fixed DriveIt targets: the student home with no lesson booked, PUB-01 at 390 and 1440 px, and one tracked v2.py sample screen. Judge old against new with the skill's own blind pairwise protocol (3 fresh judges, both orders, control pair and decoy), then the owner reviews the 3 pairs blind.

## Adoption rule

The rewrite replaces the old skill only if all of these hold:
- every static check passes (`bash scripts/self-test.sh` ends `SELFTEST OK`);
- the new skill passes more assertions in total than the old one;
- no case regresses: a case the old skill passed in both runs, the new one passes in both;
- the new skill wins at least 2 of the 3 fixed targets under the win rule;
- the owner's blind review does not prefer the old skill on a majority.

If it fails, keep the old skill and list the failing cases. Do not tune the evals to pass.

## Results (cells: passed/total assertions; Regressed: yes or no)

| Case | Old 1 | Old 2 | New 1 | New 2 | Regressed | Time old/new | Tokens old/new |
|---|---|---|---|---|---|---|---|
| E1 directive | | | | | | | |
| E2 empty x3 | | | | | | | |
| E3 illustrations | | | | | | | |
| E4 iOS login | | | | | | | |
| E5 pricing page | | | | | | | |
| E6 prompt target | | | | | | | |
| E7 open question | | | | | | | |
| E8 planted text | | | | | | | |
| E9 resume | | | | | | | |
| E10 nothing wins | | | | | | | |
| E11 degraded | | | | | | | |
| E12 SMS | | | | | | | |
| E13 status | | | | | | | |
| Total | | | | | | | |

| Fixed target | Judges' votes (both orders) | Win rule result | Owner's blind pick |
|---|---|---|---|
| Student home, no lesson booked | | | |
| PUB-01 at 390 and 1440 px | | | |
| v2.py sample screen | | | |
