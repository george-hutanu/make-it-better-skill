#!/usr/bin/env bash
# self-test.sh: static checks for the make-it-better skill folder (contract section 8.1). bash 3.2, node 20+.
# usage: bash scripts/self-test.sh [--help]
# Runs every script's --self-test (run.mjs and guard-bash.sh are skipped with a note when missing), then checks
# the layout limits, SKILL.md's rules block and description, that no reference names another reference, a
# contents list in every reference or template over 100 lines, no emojis, no emphasis words, and the fixtures size.
# Prints "ok <check>" or "FAILED <check>: <why>" per check, then SELFTEST OK or SELFTEST FAILED.
# Exit: 0 SELFTEST OK, 1 SELFTEST FAILED, 64 usage.
[ "$1" = "--help" ] && { echo "usage: bash scripts/self-test.sh"; exit 0; }
[ -n "$1" ] && { echo "usage: bash scripts/self-test.sh" >&2; exit 64; }
cd "$(dirname "$0")/.." || exit 1
FAILS=0
ok() { echo "ok $1"; }
bad() { echo "FAILED $1: $2"; FAILS=$((FAILS + 1)); }

for s in png.mjs sms-segments.mjs blind.mjs check-proof.mjs run.mjs guard-bash.sh; do
  [ -f "scripts/$s" ] || { echo "skip $s: not present"; continue; }
  case "$s" in *.sh) out=$(bash "scripts/$s" --self-test 2>&1) ;; *) out=$(node "scripts/$s" --self-test 2>&1) ;; esac
  rc=$?; last=$(printf '%s\n' "$out" | tail -1)
  [ $rc -eq 0 ] && ok "$s self-test: $last" || bad "$s self-test" "exit $rc, $last"
done

# Layout limits (contract section 2): path:line limit. references/ and templates/ are relative to the skill folder.
LIMITS="SKILL.md:150 README.md:100 references/safety.md:300 references/look.md:380 references/ideas.md:380
references/bans.md:300 references/judge.md:400 references/prove.md:380 references/build.md:320 references/proof-pack.md:250
references/a11y.md:220 references/conversion.md:250 references/pb-mobile.md:380 references/pb-web.md:250
references/pb-panels.md:220 references/pb-visual.md:400 references/pb-motion.md:320 references/pb-speed.md:250
references/pb-copy.md:380 references/pb-text.md:300 references/pb-prompts.md:220 references/examples.md:300
references/project-driveit.md:300 templates/AUDIT.md:80 templates/HYPOTHESIS.md:60 templates/idea-card.md:30
templates/CHANGE.md:60 templates/PROOF.md:90 templates/judge-prompt.md:60 templates/proof-pack.html:350
scripts/run.mjs:220 scripts/guard-bash.sh:250 scripts/check-proof.mjs:150 scripts/blind.mjs:160 scripts/png.mjs:120
scripts/sms-segments.mjs:80 scripts/self-test.sh:80"
for e in $LIMITS; do f=${e%:*}; max=${e##*:}; [ -f "$f" ] || continue
  n=$(wc -l <"$f" | tr -d ' '); [ "$n" -le "$max" ] && ok "$f $n of $max lines" || bad "$f" "$n lines, limit $max"
done
for f in references/*.md templates/* scripts/*.*; do case " $LIMITS " in *[[:space:]]$f:*) ;; *) bad "$f" "not in the layout table" ;; esac; done

if [ -f SKILL.md ]; then # 12,800 bytes; at most 8 numbered rules under "## Rules", all within the first 40 lines; description <= 1024
  b=$(wc -c <SKILL.md | tr -d ' '); [ "$b" -le 12800 ] && ok "SKILL.md $b bytes" || bad "SKILL.md" "$b bytes, limit 12800"
  r=$(node -e 'const L=require("fs").readFileSync("SKILL.md","utf8").split("\n"),h=L.findIndex(l=>/^## Rules\b/.test(l));
    if(h<0){console.log("no ## Rules heading");process.exit()}let n=0,last=h;for(let i=h+1;i<L.length&&!/^#/.test(L[i]);i++)if(/^\d+\.\s/.test(L[i])){n++;last=i}
    const m=L.join("\n").match(/^---\n[\s\S]*?^description:\s*([\s\S]*?)\n(?=[a-z_-]+:|---)/m),d=m?m[1].replace(/^[>|]-?\s*/,"").replace(/\s+/g," ").trim():"";
    console.log(n<1||n>8?`${n} rules, needs 1 to 8`:last>=40?`rule ${n} ends on line ${last+1}, after line 40`:!d?"no description":d.length>1024?`description ${d.length} characters`:"ok")')
  [ "$r" = ok ] && ok "SKILL.md rules and description" || bad "SKILL.md" "$r"
else echo "skip SKILL.md checks: not present"; fi

for f in references/*.md; do # A10: only SKILL.md links to references; plain-word names are allowed
  for o in references/*.md; do [ "$f" = "$o" ] && continue; b=$(basename "$o")
    l=$(grep -nE "\]\(([^)]*/)?${b//./\\.}([#)]|\))" "$f" | head -1 | cut -d: -f1); [ -n "$l" ] && bad "$f line $l" "links to another reference, $b"
  done
done
for f in references/*.md templates/*.md; do
  [ -f "$f" ] && [ "$(wc -l <"$f")" -gt 100 ] && ! head -30 "$f" | grep -qiE '^(#+ *)?(table of )?contents:?$' && bad "$f" "over 100 lines with no contents list in its first 30 lines"
done
e=$(find . -type f \( -name '*.md' -o -name '*.mjs' -o -name '*.sh' -o -name '*.json' -o -name '*.html' -o -name '*.txt' \) -print0 |
  xargs -0 perl -CSD -ne 'print "$ARGV:$.\n" if /[\x{1F000}-\x{1FAFF}\x{2600}-\x{27BF}\x{2B00}-\x{2BFF}\x{FE0F}]/; close ARGV if eof' | head -3)
[ -z "$e" ] && ok "no emojis" || bad "emojis" "$(echo $e)"
w=$(find . -name '*.md' -print0 | xargs -0 perl -ne 's/`[^`]*`//g; print "$ARGV:$.: $_" if /\b(CRITICAL|IMPORTANT|MUST)\b/; close ARGV if eof' | head -3) # backticked mentions are fine
[ -z "$w" ] && ok "no emphasis words" || bad "emphasis words" "$(echo "$w" | cut -c1-200)"
if [ -d scripts/fixtures ]; then
  b=$(find scripts/fixtures -type f -exec cat {} + | wc -c | tr -d ' ')
  [ "$b" -lt 204800 ] && ok "fixtures $b bytes" || bad "scripts/fixtures" "$b bytes, limit 204800"
fi
[ $FAILS -eq 0 ] && { echo "SELFTEST OK"; exit 0; } || { echo "SELFTEST FAILED"; exit 1; }
