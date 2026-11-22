#!/usr/bin/env node
// make-fixtures.mjs: rebuilds the check-proof fixtures in this folder from code.
// usage: node make-fixtures.mjs   (deletes and rewrites every pass-* and fail-* folder here)
// Each folder is a small run folder plus expect.txt: the exact ERROR: lines check-proof must print,
// then PROOF OK or PROOF FAILED. One pass-* folder per mode, one fail-* folder per check-proof rule.
// Each fail-* folder starts from the passing run and changes one thing, so it shows one ERROR line.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { encode } from '../png.mjs'; import { pair, tally } from '../blind.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const png = (w, h, v) => { const d = Buffer.alloc(w * h * 4, 255); for (let i = 0; i < d.length; i += 4) d[i] = v; return encode(w, h, d); };
const IDEAS = (n, lenses) => '# Ideas\n' + [...Array(n)].map((_, i) => `- M${i + 1} lens ${lenses[i % lenses.length]}: way ${i + 1} (cards I${i + 1})`).join('\n') + '\n';
const P1 = '# Hypothesis\n\n## Part 1\n- Problem: P1, the next lesson is below the fold.\n- Metric: taps to the next lesson, baseline 3.\n';
const P2 = '\n## Part 2\n- Change: put the next lesson first.\n- Failed if: taps stay at 3 or a guardrail falls.\n';

function base() {
  const lock = (t, b) => `${t} HASH HYPOTHESIS.md sha256:${sha(b)} bytes=${Buffer.byteLength(b)}\n`;
  return {
    'run.json': { run: '2026-01-01-fixture', target: 'fixture', type: 'app', size: 'Small', goal: 'look', mode: 'open', session_id: 'fixture',
      stage: 'A', state: 'working', go_recorded: false, go_source: null, attempts: 1, verdict: null, outcome: null, proof_ok: false,
      branch: null, worktree: null, pack_url: null, started: '2026-01-01T00:00:00Z', finished: false },
    'LOG.md': '# Log\n' + lock('2026-01-01T00:10:00.000Z', P1) + lock('2026-01-01T00:20:00.000Z', P1 + P2), 'HYPOTHESIS.md': P1 + P2,
    'IDEAS.md': IDEAS(14, [1, 2, 3, 4, 5, 6]),
    before: { 'home-ideal.png': png(8, 8, 10), 'home-empty.png': png(8, 8, 20) },
    after: { 'home-ideal.png': png(8, 8, 30), 'home-empty.png': png(8, 8, 20) },
    judge: { 'home-ideal': { tag: 'touched', votes: ['after', 'after'] } },
    proof: {
      Verdict: 'VERDICT: WIN', 'Target and goal': 'fixture home, app, look, Small',
      Hypothesis: 'HYPOTHESIS.md', Evidence: '- E1 before/home-ideal.png\n- E2 https://developer.apple.com/design\n- E3 ./LOG.md',
      Considered: '- Card\n- Banner\n- Badge',
      Change: 'FILE apps/ios/Home.swift +12 -4', Pairs: '- home-ideal.png touched\n- home-empty.png context',
      Judges: '{TALLY}', 'Proxy tests': 'None.',
      Gates: '| Gate | Result |\n|---|---|\n| contrast | PASS |',
      'Speed and motion': 'None.', Claims: '- PROXY: taps 3 to 1',
      'Checks run': '- exit 0: pnpm format:check', 'Risks and rollback': 'None.',
      'Not checked': 'None.', 'Also noticed': 'None.',
    },
  };
}

const RAW = (id, j, o, v, x, y) => `PAIR: ${id}\nORDER: ${o}\nVOTE: ${v}\nSCORE X: ${x}\nSCORE Y: ${y}\n${j}${o}\n`;

function write(dir, f) {
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  for (const k of ['run.json', 'LOG.md', 'HYPOTHESIS.md', 'IDEAS.md']) if (f[k] != null) fs.writeFileSync(path.join(dir, k), typeof f[k] === 'string' ? f[k] : JSON.stringify(f[k]) + '\n');
  for (const side of ['before', 'after']) for (const [n, b] of Object.entries(f[side])) { fs.mkdirSync(path.join(dir, side), { recursive: true }); fs.writeFileSync(path.join(dir, side, n), b); }
  for (const [id, j] of Object.entries(f.judge)) {
    const file = Object.keys(f.before).find(n => n.startsWith(id + '.')), jd = path.join(dir, 'judges', id);
    const key = pair(path.join(dir, 'before', file), path.join(dir, 'after', file), jd, { tag: j.tag, seed: 'fixture' });
    key.sources = { before: `before/${file}`, after: `after/${file}` }; if (j.created) key.created = j.created;
    fs.writeFileSync(path.join(jd, 'key.json'), JSON.stringify(key) + '\n');
    fs.writeFileSync(path.join(jd, 'prompt.md'), fs.readFileSync(path.join(jd, 'prompt.md'), 'utf8').replace(/^\n/, ''));
    j.votes.forEach((pref, i) => ['1', '2'].forEach(o => {
      const v = pref === 'same' ? 'SAME' : pref === 'first' ? (o === '1' ? 'X' : 'Y') : key.X === pref ? 'X' : 'Y';
      const [sa, sb] = [8, 6], [x, y] = key.X === 'after' ? [sa, sb] : [sb, sa];
      fs.writeFileSync(path.join(jd, `raw-j${i + 1}-o${o}.txt`), (j.raw || RAW)(id, `j${i + 1}`, o, v, x, y));
    }));
    for (const r of j.drop || []) fs.rmSync(path.join(jd, r));
  }
  const t = fs.existsSync(path.join(dir, 'judges')) ? tally(path.join(dir, 'judges'), f['run.json'].size).line : 'TALLY WIN touched=1 won=1 lost=0 tied=0';
  const proof = Object.entries(f.proof).map(([k, v]) => `## ${k}\n${v.replace('{TALLY}', f.tallyLine || t)}\n`).join('');
  fs.writeFileSync(path.join(dir, 'PROOF.md'), `# PROOF: fixture\n${proof}`);
  if (f.swap) { const kp = path.join(dir, 'judges', 'home-ideal', 'key.json'), k = JSON.parse(fs.readFileSync(kp)); [k.X, k.Y] = [k.Y, k.X]; fs.writeFileSync(kp, JSON.stringify(k) + '\n'); }
  for (const k of f.remove || []) fs.rmSync(path.join(dir, k), { recursive: true, force: true });
  if (f.after2) fs.writeFileSync(path.join(dir, 'after', 'home-ideal.png'), f.after2);
  fs.writeFileSync(path.join(dir, 'expect.txt'), [...(f.expect || []).map(e => `ERROR: ${e}`), f.expect?.length ? 'PROOF FAILED' : 'PROOF OK'].join('\n') + '\n');
}

const cases = {
  'pass': f => f,
  'pass-directed': f => { f['run.json'].mode = 'directed'; f['IDEAS.md'] = null; f.proof.Considered = 'None.'; return f; },
  'pass-text': f => {
    f.before = { 'prompt.md': 'Old prompt text.\n' }; f.after = { 'prompt.md': 'New prompt text.\n' }; f.judge = { prompt: { tag: 'touched', votes: ['after', 'after'] } };
    f.proof.Pairs = '- prompt.md touched'; f.proof.Evidence = f.proof.Evidence.replace('home-ideal.png', 'prompt.md'); return f;
  },
  'fail-missing-file': f => { f.remove = ['PROOF.md']; f.expect = ['missing file: PROOF.md']; return f; },
  'fail-bad-size': f => { f['run.json'].size = 'Huge'; f.expect = ['run.json size is "Huge"; expected Small, Medium or Large']; return f; },
  'fail-missing-section': f => { delete f.proof['Also noticed']; f.expect = ['missing section: Also noticed']; return f; },
  'fail-empty-section': f => { f.proof['Also noticed'] = '<!-- 3 lines at most -->'; f.expect = ['empty section: Also noticed']; return f; },
  'fail-no-verdict': f => { f.proof.Verdict = 'VERDICT: <WIN | NO CLEAR WIN | LOSS>'; f.expect = ['Verdict has no line "VERDICT: WIN", "VERDICT: NO CLEAR WIN" or "VERDICT: LOSS"']; return f; },
  'fail-hash-mismatch': f => {
    f['HYPOTHESIS.md'] = f['HYPOTHESIS.md'].replace('baseline 3', 'baseline 4');
    f.expect = [`HYPOTHESIS.md changed above its lock of 2026-01-01T00:10:00.000Z: the first ${P1.length} bytes no longer hash to ${sha(P1)}`]; return f;
  },
  'fail-no-lock': f => { f['LOG.md'] = f['LOG.md'].replace(/^.*T00:20:00.*\n/m, ''); f.expect = ['LOG.md has 1 HASH lines for HYPOTHESIS.md; needs 2 (the part 1 and part 2 locks)']; return f; },
  'fail-text-after-lock': f => { f['HYPOTHESIS.md'] += '- Added after the lock: taps fall to 1.\n'; f.expect = ['HYPOTHESIS.md has text after its last lock (2026-01-01T00:20:00.000Z)']; return f; },
  'fail-locked-after-capture': f => { f['LOG.md'] = f['LOG.md'].replace('2026-01-01T00:20:00.000Z', '2099-01-01T00:00:00.000Z'); f.expect = ['HYPOTHESIS.md part 2 was locked at 2099-01-01T00:00:00.000Z, after the first after capture']; return f; },
  'fail-few-evidence': f => { f.proof.Evidence = f.proof.Evidence.replace('./LOG.md', 'notes/missing.json'); f.expect = ['Evidence has 2 lines with a URL or an existing path; needs 3']; return f; },
  'fail-untagged-pair': f => { f.proof.Pairs = '- home-ideal.png touched'; f.expect = ['pair home-empty.png is not listed in Pairs as touched or context']; return f; },
  'fail-no-after': f => { delete f.after['home-empty.png']; f.expect = ['before/home-empty.png has no after/home-empty.png']; return f; },
  'fail-size-mismatch': f => { f.after['home-empty.png'] = png(9, 8, 20); f.expect = ['pair home-empty.png size differs: before 8x8, after 9x8']; return f; },
  'fail-unchanged-touched': f => { f.after['home-ideal.png'] = f.before['home-ideal.png']; f.expect = ['touched pair home-ideal.png is identical before and after']; return f; },
  'fail-unknown-pair': f => { f.proof.Pairs += '\n- home-error.png context'; f.expect = ['Pairs lists home-error.png, which is not in before/']; return f; },
  'fail-no-touched': f => { f.after['home-ideal.png'] = f.before['home-ideal.png']; f.proof.Pairs = '- home-ideal.png context\n- home-empty.png context'; f.remove = ['judges']; f.expect = ['no touched pair']; return f; },
  'fail-unjudged-touched': f => { f.remove = ['judges']; f.expect = ['touched pair home-ideal.png has no judges/home-ideal/key.json']; return f; },
  'fail-unjudged-context-change': f => { f.after['home-empty.png'] = png(8, 8, 21); f.expect = ['changed pair home-empty.png has no judges/home-empty/key.json']; return f; },
  'fail-judged-other-images': f => { f.after2 = png(8, 8, 40); f.expect = ['judges/home-ideal/key.json does not match before/home-ideal.png and after/home-ideal.png']; return f; },
  'fail-swapped-labels': f => { f.swap = true; f.expect = ['judges/home-ideal/X.png and Y.png do not show the files key.json names',
    'Judges TALLY line does not match the votes: wrote "TALLY WIN touched=1 won=1 lost=0 tied=0", votes give "TALLY LOSS touched=1 won=0 lost=1 tied=0"']; return f; },
  'fail-tag-mismatch': f => {
    f.judge['home-empty'] = { tag: 'touched', votes: ['same', 'same'] }; f.proof.Verdict = 'VERDICT: NO CLEAR WIN';
    f.expect = ['pair home-empty.png is context in Pairs but touched in judges/home-empty/key.json']; return f;
  },
  'fail-missing-raw': f => { f.judge['home-ideal'].drop = ['raw-j2-o2.txt']; f.expect = ['judges/home-ideal/raw-j2-o2.txt is missing']; return f; },
  'fail-no-raw': f => { f.judge['home-ideal'].votes = []; f.expect = ['judges/home-ideal has no raw judge replies']; return f; },
  'fail-copied-raw': f => { f.judge['home-ideal'].raw = (id, j, o, v, x, y) => RAW(id, j === 'j2' && o === '1' ? 'j1' : j, o, v, x, y); f.expect = ['judges/home-ideal/raw-j2-o1.txt is a copy of raw-j1-o1.txt']; return f; },
  'fail-stale-raw': f => { f.judge['home-ideal'].created = '2099-01-01T00:00:00.000Z'; f.expect = ['judges/home-ideal has raw replies older than the pair (key.json created 2099-01-01T00:00:00.000Z)']; return f; },
  'fail-bad-vote': f => { f.judge['home-ideal'].raw = (id, j, o, v, x, y) => RAW(id, j, o, j === 'j1' && o === '1' ? 'maybe' : v, x, y); f.expect = ['judges/home-ideal/raw-j1-o1.txt: no VOTE line with X, Y or SAME']; return f; },
  'fail-wrong-order': f => { f.judge['home-ideal'].raw = (id, j, o, v, x, y) => (r => j === 'j2' && o === '2' ? r.replace('ORDER: 2', 'ORDER: 1') : r)(RAW(id, j, o, v, x, y)); f.expect = ['judges/home-ideal/raw-j2-o2.txt: ORDER is not 2']; return f; },
  'fail-too-few-judges': f => { f['run.json'].size = 'Medium'; f.expect = ['judges/home-ideal has 2 judges; Medium needs 3']; return f; },
  'fail-no-tally-line': f => { f.proof.Judges = 'none'; f.expect = ['Judges has no TALLY line']; return f; },
  'fail-tally-mismatch': f => {
    f.judge['home-ideal'].votes = ['after', 'first']; f.tallyLine = 'TALLY WIN touched=1 won=1 lost=0 tied=0';
    f.expect = ['Judges TALLY line does not match the votes: wrote "TALLY WIN touched=1 won=1 lost=0 tied=0", votes give "TALLY NO CLEAR WIN touched=1 won=0 lost=0 tied=1"']; return f;
  },
  'fail-verdict-above-tally': f => { f.judge['home-ideal'].votes = ['after', 'first']; f.expect = ['Verdict WIN is above the tally (NO CLEAR WIN)']; return f; },
  'fail-self-judged-win': f => { f.proof.Judges += '\nSELF-JUDGED, NOT INDEPENDENT'; f.expect = ['Verdict WIN on a self-judged run; the most it can reach is NO CLEAR WIN']; return f; },
  'fail-gate-fail-win': f => { f.proof.Gates = f.proof.Gates.replace('| PASS |', '| FAIL |'); f.expect = ['Verdict WIN but gate "contrast" is FAIL']; return f; },
  'fail-unmeasured-not-listed': f => { f.proof.Gates += '\n| largest text | UNMEASURED |'; f.expect = ['gate "largest text" is UNMEASURED but not listed under Not checked']; return f; },
  'fail-untagged-claim': f => { f.proof.Claims += '\n- Users will book faster.'; f.expect = ['claim has no tag MEASURED, PROXY or HYPOTHESIS: - Users will book faster.']; return f; },
  'fail-nonzero-check': f => { f.proof['Checks run'] += '\n- exit 1: pnpm check:ui-text'; f.expect = ['check exited 1: pnpm check:ui-text']; return f; },
  'fail-no-exit-code': f => { f.proof['Checks run'] += '\n- pnpm check:ui-text'; f.expect = ['check line has no exit code: - pnpm check:ui-text']; return f; },
  'fail-stage-b-no-checks': f => { f['run.json'].stage = 'B'; f.proof['Checks run'] = 'None.'; f.expect = ['Checks run lists no command; stage B needs the project checks']; return f; },
  'fail-migration-in-diff': f => { f.proof.Change += '\nFILE apps/api/migrations/0042_add_slot.sql +10 -0'; f.expect = ['diff touches apps/api/migrations/0042_add_slot.sql (migration, permission or policy file) and Change cites no spec for it']; return f; },
  'pass-migration-allowed': f => { f.proof.Change += '\nFILE apps/api/migrations/0042_add_slot.sql +10 -0\nALLOWED apps/api/migrations/0042_add_slot.sql by E-15-38'; return f; },
  'fail-no-ideas': f => { f['IDEAS.md'] = null; f.expect = ['missing file: IDEAS.md']; return f; },
  'fail-mechanism-floor': f => { f['IDEAS.md'] = IDEAS(5, [1, 2, 3, 4]); f.expect = ['IDEAS.md shows 5 distinct mechanisms; the Small floor is 6']; return f; },
  'fail-few-lenses': f => { f['IDEAS.md'] = IDEAS(14, [1, 2]); f.expect = ['IDEAS.md mechanisms span 2 lenses; Small needs 3']; return f; },
  'fail-considered-count': f => { f.proof.Considered = '- Banner\n- Badge'; f.expect = ['Considered lists 2 rejected finalists; needs 3 to 5']; return f; },
};

for (const d of fs.readdirSync(HERE)) if (/^(pass|fail)(-|$)/.test(d)) fs.rmSync(path.join(HERE, d), { recursive: true, force: true });
for (const [name, mutate] of Object.entries(cases)) write(path.join(HERE, name), mutate(base()));
console.log(`FIXTURES ${Object.keys(cases).length} ${HERE}`);
