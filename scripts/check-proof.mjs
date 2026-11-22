#!/usr/bin/env node
// check-proof.mjs: checks one make-it-better run folder against its PROOF.md. No dependencies.
// usage: node check-proof.mjs <run folder | run id> [--no-set] [--pxdiff <path|none>]
// Reads run.json, LOG.md (run.mjs HASH lines), HYPOTHESIS.md, PROOF.md, IDEAS.md (open mode), before/, after/, judges/.
// Prints one "ERROR: <reason>" line per failure, then "PROOF OK" or "PROOF FAILED". Then runs
// "node run.mjs set <run folder> proof_ok true|false" (and, on a pass, verdict <PROOF.md verdict>) next to this file (not with --no-set; a failure prints WARN on stderr).
// Pixel diff: --pxdiff, else $CLAUDE_PROJECT_DIR/.claude/skills/qa/scripts/pxdiff.py if present, else png.mjs.
// Exit: 0 PROOF OK, 1 PROOF FAILED, 64 usage. Also --help, --self-test (every fixtures/ folder against its expect.txt).
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
import { tally } from './blind.mjs'; import { isPng, header, diff, strip } from './png.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), RANK = { LOSS: 0, 'NO CLEAR WIN': 1, WIN: 2 };
const SECTIONS = ['Verdict', 'Target and goal', 'Hypothesis', 'Evidence', 'Considered', 'Change', 'Pairs', 'Judges',
  'Proxy tests', 'Gates', 'Speed and motion', 'Claims', 'Checks run', 'Risks and rollback', 'Not checked', 'Also noticed'];
const FLOOR = { Small: 6, Medium: 10, Large: 14 }; // distinct mechanisms in IDEAS.md (contract section 4, conflict 11)
const LENSES = { Small: 3, Medium: 4, Large: 4 }; // lenses the mechanisms span (contract conflict 11, amendment A1)
const MIN_EVIDENCE = 3; // evidence lines with a URL or an existing path (B13)
// Migration, permission and policy files need a cited spec (B13): an ALLOWED line in Change.
const RISKY = [/(^|\/)migrations?\//i, /(^|\/)[^/]*(permission|polic(y|ies))[^/]*$/i, /\.entitlements$/,
  /(^|\/)AndroidManifest\.xml$/, /(^|\/)PrivacyInfo\.xcprivacy$/, /\.rules$/];
const sha = b => crypto.createHash('sha256').update(b).digest('hex'), bullets = lines => lines.filter(l => /^\s*[-*]\s+\S/.test(l));
const sections = (text, S = {}, cur = null) => { // "## Name" heading -> its lines, HTML comments removed
  for (const l of text.replace(/<!--[\s\S]*?-->/g, '').split('\n')) { const m = l.match(/^## (.+?)\s*$/); if (m) S[cur = m[1]] = []; else if (cur) S[cur].push(l); }
  return S;
};
function samePair(a, b, pxdiff) { // -> 'same' | 'differs' | 'WxH, after WxH' (size) | Error
  const A = fs.readFileSync(a), B = fs.readFileSync(b); if (!isPng(A) || !isPng(B)) return A.equals(B) ? 'same' : 'differs';
  const ha = header(A), hb = header(B); if (ha.width !== hb.width || ha.height !== hb.height) return `before ${ha.width}x${ha.height}, after ${hb.width}x${hb.height}`;
  if (A.equals(B)) return 'same';
  if (pxdiff) { const r = spawnSync('python3', [pxdiff, a, b]); if (r.status === 0 || r.status === 1) return r.status ? 'differs' : 'same'; }
  return diff(A, B).differing ? 'differs' : 'same';
}
export function check(dir, o = {}) {
  const E = [], P = (...f) => path.join(dir, ...f), has = f => fs.existsSync(P(f)), rd = f => fs.readFileSync(P(f), 'utf8');
  for (const f of ['run.json', 'LOG.md', 'HYPOTHESIS.md', 'PROOF.md']) if (!has(f)) E.push(`missing file: ${f}`); if (E.length) return E;
  let run; try { run = JSON.parse(rd('run.json')); } catch { return ['run.json is not valid JSON']; }
  const size = run.size, open = run.mode !== 'directed', S = sections(rd('PROOF.md')), sec = n => S[n] || [];
  if (!FLOOR[size]) E.push(`run.json size is "${size}"; expected Small, Medium or Large`);
  for (const n of SECTIONS) if (!S[n]) E.push(`missing section: ${n}`); else if (!S[n].some(l => l.trim())) E.push(`empty section: ${n}`);
  const vm = sec('Verdict').join('\n').match(/^\W*VERDICT:\s*(WIN|NO CLEAR WIN|LOSS)\s*$/m), verdict = E.verdict = vm && vm[1]; // main() copies a checked verdict to run.json
  if (S.Verdict && !verdict) E.push('Verdict has no line "VERDICT: WIN", "VERDICT: NO CLEAR WIN" or "VERDICT: LOSS"');
  // Hypothesis locks: "run.mjs hash" appends "<time> HASH HYPOTHESIS.md sha256:<hex> bytes=<n>" to LOG.md. The first
  // line locks part 1, the last part 2; each must still hash the file's first <n> bytes, and nothing follows the last.
  const hyp = fs.readFileSync(P('HYPOTHESIS.md')), locks = [...rd('LOG.md').matchAll(/^(\S+) HASH (\S+) sha256:([0-9a-f]{64}) bytes=(\d+)\s*$/gm)].filter(m => m[2] === 'HYPOTHESIS.md');
  const firstAfter = Math.min(...(has('after') ? fs.readdirSync(P('after')).map(f => fs.statSync(P('after', f)).mtimeMs) : [])), last = locks.at(-1);
  const broken = locks.find(m => hyp.length < +m[4] || sha(hyp.subarray(0, +m[4])) !== m[3]);
  if (locks.length < 2) E.push(`LOG.md has ${locks.length} HASH lines for HYPOTHESIS.md; needs 2 (the part 1 and part 2 locks)`);
  else if (broken) E.push(`HYPOTHESIS.md changed above its lock of ${broken[1]}: the first ${broken[4]} bytes no longer hash to ${broken[3]}`);
  else if (hyp.length > +last[4]) E.push(`HYPOTHESIS.md has text after its last lock (${last[1]})`);
  else if (Date.parse(last[1]) > firstAfter) E.push(`HYPOTHESIS.md part 2 was locked at ${last[1]}, after the first after capture`);
  // Evidence: lines with a URL or a path that exists (relative to the run folder, absolute, or ~/).
  const exists = t => fs.existsSync(path.resolve(dir, t.replace(/^~(?=\/)/, os.homedir())));
  const ev = bullets(sec('Evidence')).filter(l => /https?:\/\/\S/.test(l) || l.split(/[\s`'"()<>[\],;]+/)
    .filter(t => t.includes('/') && !/^https?:/.test(t)).some(t => exists(t.replace(/[.:;,]+$/, '').replace(/:\d+(-\d+)?$/, ''))));
  if (ev.length < MIN_EVIDENCE) E.push(`Evidence has ${ev.length} lines with a URL or an existing path; needs ${MIN_EVIDENCE}`);
  // Pairs: every file in before/ has an after/ twin of the same pixel size; touched pairs differ and were judged.
  const tags = {}; for (const l of sec('Pairs')) { const m = l.match(/^\s*[-*]\s+`?([^\s`]+)`?\s+(touched|context)\b/); if (m) tags[path.basename(m[1])] = m[2]; }
  const before = has('before') ? fs.readdirSync(P('before')).filter(f => !f.startsWith('.')) : [];
  const px = o.pxdiff === 'none' ? null : o.pxdiff || [process.env.CLAUDE_PROJECT_DIR && path.join(process.env.CLAUDE_PROJECT_DIR, '.claude/skills/qa/scripts/pxdiff.py')].find(f => f && fs.existsSync(f));
  for (const f of before) {
    const id = f.replace(/\.[^.]+$/, ''), kp = P('judges', id, 'key.json'); if (!tags[f]) E.push(`pair ${f} is not listed in Pairs as touched or context`);
    if (!fs.existsSync(P('after', f))) { E.push(`before/${f} has no after/${f}`); continue; }
    let r; try { r = samePair(P('before', f), P('after', f), px); } catch (e) { E.push(`cannot read pair ${f}: ${e.message}`); continue; }
    if (r.startsWith('before ')) E.push(`pair ${f} size differs: ${r}`);
    else if (tags[f] === 'touched' && r === 'same') E.push(`touched pair ${f} is identical before and after`);
    if (!fs.existsSync(kp)) { if (tags[f] === 'touched' || r === 'differs') E.push(`${tags[f] === 'touched' ? 'touched' : 'changed'} pair ${f} has no judges/${id}/key.json`); continue; }
    const key = JSON.parse(fs.readFileSync(kp, 'utf8')), [lb, la] = key.labels || [];
    const shows = (n, l) => { const x = P('judges', id, n + key.ext), s = P(l === lb ? 'before' : 'after', f); if (!fs.existsSync(x)) return true;
      try { return samePair(x, s) === 'same'; } catch { return fs.readFileSync(x).equals(strip(fs.readFileSync(s)).buf); } };
    if (key.sha256?.[lb] !== sha(fs.readFileSync(P('before', f))) || key.sha256?.[la] !== sha(fs.readFileSync(P('after', f))))
      E.push(`judges/${id}/key.json does not match before/${f} and after/${f}`);
    else if (!shows('X', key.X) || !shows('Y', key.Y)) E.push(`judges/${id}/X${key.ext} and Y${key.ext} do not show the files key.json names`);
    if (tags[f] && key.tag !== tags[f]) E.push(`pair ${f} is ${tags[f]} in Pairs but ${key.tag} in judges/${id}/key.json`);
    if (last && Date.parse(last[1]) <= firstAfter /* mtimes can be touched */ && Date.parse(key.created) < Date.parse(last[1])) E.push(`judges/${id} was paired at ${key.created}, before the part 2 lock (${last[1]})`);
  }
  for (const f of Object.keys(tags)) if (!before.includes(f)) E.push(`Pairs lists ${f}, which is not in before/`);
  if (!Object.values(tags).includes('touched')) E.push('no touched pair');
  // Judges: blind.mjs recounts the raw replies; the TALLY line in PROOF.md must match it exactly.
  const jtext = sec('Judges'), tl = jtext.map(l => l.trim().replace(/^[-*]\s+/, '').replace(/`/g, '')).find(l => l.startsWith('TALLY ')); if (!tl) E.push('Judges has no TALLY line');
  if (has('judges')) { const t = tally(P('judges'), FLOOR[size] ? size : undefined); E.push(...t.errors);
    if (tl && !t.errors.length && tl !== t.line) E.push(`Judges TALLY line does not match the votes: wrote "${tl}", votes give "${t.line}"`);
    else if (tl && !t.errors.length && verdict && RANK[verdict] > RANK[t.verdict]) E.push(`Verdict ${verdict} is above the tally (${t.verdict})`);
  }
  if (verdict === 'WIN' && /SELF-JUDGED/i.test(jtext.join('\n'))) E.push('Verdict WIN on a self-judged run; the most it can reach is NO CLEAR WIN');
  // Tables: an UNMEASURED row must be named under Not checked; a FAIL in Gates blocks a WIN.
  const notChecked = sec('Not checked').join('\n').toLowerCase(), isSep = l => /^\s*\|[\s:|-]+\|\s*$/.test(l || '');
  for (const n of ['Proxy tests', 'Gates', 'Speed and motion']) sec(n).forEach((l, i, a) => {
    if (!/^\s*\|/.test(l) || isSep(l) || isSep(a[i + 1])) return;
    const cells = l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()), name = cells[0];
    if (/\bUNMEASURED\b/.test(l) && !notChecked.includes(name.toLowerCase())) E.push(`gate "${name}" is UNMEASURED but not listed under Not checked`);
    if (n === 'Gates' && verdict === 'WIN' && cells.at(-1) === 'FAIL') E.push(`Verdict WIN but gate "${name}" is FAIL`);
  });
  for (const l of bullets(sec('Claims'))) if (!/\b(MEASURED|PROXY|HYPOTHESIS)\b/.test(l)) E.push(`claim has no tag MEASURED, PROXY or HYPOTHESIS: ${l.trim()}`);
  const checks = bullets(sec('Checks run'));
  for (const l of checks) { const m = l.match(/\bexit\s+(-?\d+)\b/i), cmd = l.trim().replace(/^[-*]\s+/, '').replace(/^exit\s+-?\d+:\s*/i, '');
    if (!m) E.push(`check line has no exit code: ${l.trim()}`); else if (+m[1] !== 0) E.push(`check exited ${m[1]}: ${cmd}`); }
  if (run.stage === 'B' && !checks.length) E.push('Checks run lists no command; stage B needs the project checks');
  // Diff: FILE lines in Change, plus the worktree's own diff when run.json names one.
  const files = sec('Change').map(l => (l.match(/^\W*FILE\s+`?([^\s`]+)/) || [])[1]).filter(Boolean);
  const allowed = sec('Change').map(l => (l.match(/^\W*ALLOWED\s+`?([^\s`]+)`?\s+by\s+\S/) || [])[1]).filter(Boolean);
  if (run.worktree && fs.existsSync(run.worktree)) {
    const git = (...a) => spawnSync('git', ['-C', run.worktree, ...a], { encoding: 'utf8' });
    const base = ['main', 'master'].map(b => git('merge-base', 'HEAD', b)).find(r => r.status === 0)?.stdout.trim();
    if (base) files.push(...git('diff', '--name-only', base).stdout.split('\n'), ...git('ls-files', '--others', '--exclude-standard').stdout.split('\n'));
  }
  for (const f of new Set(files.filter(Boolean))) if (RISKY.some(r => r.test(f)) && !allowed.includes(f))
    E.push(`diff touches ${f} (migration, permission or policy file) and Change cites no spec for it`);
  // Ideas (open mode): the mechanism floor over enough lenses, and 3 to 5 rejected finalists.
  if (open) {
    if (!has('IDEAS.md')) E.push('missing file: IDEAS.md'); else {
      const ms = [...rd('IDEAS.md').matchAll(/^\s*[-*]?\s*M\d+\s+lens\s+(\d+)\s*:\s*(.+?)\s*(\(cards?\b[^)]*\))?\s*$/gim)];
      const mech = new Set(ms.map(m => m[2].toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()));
      const lenses = new Set(ms.map(m => +m[1]).filter(n => n >= 1 && n <= 12));
      if (FLOOR[size] && mech.size < FLOOR[size]) E.push(`IDEAS.md shows ${mech.size} distinct mechanisms; the ${size} floor is ${FLOOR[size]}`);
      if (FLOOR[size] && lenses.size < LENSES[size]) E.push(`IDEAS.md mechanisms span ${lenses.size} lenses; ${size} needs ${LENSES[size]}`);
    }
    const c = bullets(sec('Considered')).length; if (c < 3 || c > 5) E.push(`Considered lists ${c} rejected finalists; needs 3 to 5`);
  }
  return E;
}
function resolveRun(arg) {
  if (fs.existsSync(path.join(arg, 'run.json')) || fs.existsSync(path.join(arg, 'PROOF.md'))) return path.resolve(arg);
  const home = process.env.MIB_HOME || path.join(os.homedir(), 'make-it-better');
  for (const repo of fs.existsSync(home) ? fs.readdirSync(home) : []) if (fs.existsSync(path.join(home, repo, arg, 'run.json'))) return path.join(home, repo, arg);
  return null;
}
function selfTest() {
  const root = path.join(HERE, 'fixtures'), dirs = fs.readdirSync(root).filter(d => fs.existsSync(path.join(root, d, 'expect.txt'))).sort(); let bad = !dirs.length;
  for (const d of dirs) {
    const want = fs.readFileSync(path.join(root, d, 'expect.txt'), 'utf8').split('\n').filter(Boolean), errs = check(path.join(root, d), { pxdiff: 'none' }), got = [...errs.map(e => `ERROR: ${e}`), errs.length ? 'PROOF FAILED' : 'PROOF OK'];
    const ok = got.join('\n') === want.join('\n'); bad ||= !ok;
    console.log(`${ok ? 'ok' : 'FAILED'} ${d}${ok ? '' : `\n  want: ${want.join(' | ')}\n  got:  ${got.join(' | ')}`}`);
  }
  console.log(bad ? 'SELF-TEST FAILED' : 'SELF-TEST OK'); return bad ? 1 : 0;
}
function main(argv) {
  const usage = 'usage: node check-proof.mjs <run folder | run id> [--no-set] [--pxdiff <path|none>] | --help | --self-test';
  if (argv[0] === '--help') { console.log(usage); return 0; } if (argv[0] === '--self-test') return selfTest();
  const o = { set: !argv.includes('--no-set') }, pi = argv.indexOf('--pxdiff'), rest = argv.filter((a, i) => a !== '--no-set' && (pi < 0 || (i !== pi && i !== pi + 1)));
  if (pi >= 0) o.pxdiff = argv[pi + 1];
  const dir = rest.length === 1 && !rest[0].startsWith('--') && (pi < 0 || o.pxdiff) ? resolveRun(rest[0]) : null;
  if (!dir) { console.error(rest.length === 1 ? `check-proof: no run folder or run id "${rest[0]}"\n${usage}` : usage); return 64; }
  const errs = check(dir, o); console.log([...errs.map(e => `ERROR: ${e}`), errs.length ? 'PROOF FAILED' : 'PROOF OK'].join('\n'));
  if (o.set) for (const a of [...(!errs.length && errs.verdict ? [['verdict', ...errs.verdict.split(' ')]] : []), ['proof_ok', String(!errs.length)]]) { // a pass also sets the verdict it checked
    const r = spawnSync(process.execPath, [path.join(HERE, 'run.mjs'), 'set', dir, ...a], { encoding: 'utf8', env: { ...process.env, MIB_CHECK_PROOF: '1' } });
    if (r.status !== 0) console.error(`WARN: could not set ${a[0]} through run.mjs: ${(t => t.find(l => /^(ERROR|Error)\b/.test(l)) || t[0])((r.error?.message || r.stdout + r.stderr || `exit ${r.status}`).trim().split('\n'))}`);
  }
  return errs.length ? 1 : 0;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
