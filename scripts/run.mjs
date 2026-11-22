#!/usr/bin/env node
// run.mjs: run state for make-it-better. Node 20+, no dependencies. Only this script writes run.json.
// Work folder: ${MIB_HOME:-~/make-it-better}/<repo>/<yyyy-mm-dd>-<slug>[-<n>]/ ; ledger: <MIB_HOME>/<repo>/LEDGER.md
// <repo>: --repo, else basename of $CLAUDE_PROJECT_DIR, else of the main git checkout, else of the cwd.
// usage: init --target <slug> --session <id> [--type --size --goal --mode]  -> INIT <run> <folder>
//        status [--session <id>]                    -> STATUS, one RUN line per open run, the last 5 ledger rows
//        set <run> <field> <value...>               -> SET <run> <field>=<value>
//        go <run> --source argument|chat            -> GO (needs proof_ok true and verdict WIN; a hand-set verdict clears proof_ok)
//        finish <run>                               -> FINISH (needs an outcome and this run's ledger row)
//        ledger add --run <run> (again: LEDGER UPDATE of its row) | --target <slug> --outcome <o>   [--problem --change --files --verdict --proof --where --reaction]
//        ledger react --target <slug> --reaction <text>  |  ledger show [--target <slug>] [--last <n>]
//        hash <run> <file> [--verify]               -> HASH <file> sha256:<hex> bytes=<n>, also appended to LOG.md
//        --help | --self-test. Every command takes --repo <name>. <run> is a run id or a run folder path.
// Exit: 0 ok, 1 a check failed, 64 usage error. Failures print one "ERROR: ..." line on stdout.
// How the skill uses it: SKILL.md, section "The loop".
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import crypto from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const SELF = fileURLToPath(import.meta.url);
const ENUMS = { type: ['app', 'web', 'panel', 'visual', 'motion', 'speed', 'copy', 'message', 'text', 'prompt'],
  size: ['Small', 'Medium', 'Large'], goal: ['conversion', 'look', 'speed', 'clarity'], mode: ['open', 'directed'],
  stage: ['A'], state: ['working', 'waiting-owner', 'stopped'], verdict: ['WIN', 'NO CLEAR WIN', 'LOSS'],
  outcome: ['PROPOSED', 'ADOPTED', 'BUILT', 'KEPT OLD', 'BLOCKED', 'STOPPED'], proof_ok: ['true', 'false'] };
const FREE = ['target', 'branch', 'worktree', 'pack_url', 'session_id', 'attempts'];
const COLS = ['date', 'target', 'problem (evidence)', 'change', 'files and diff size', 'verdict', 'outcome', 'proof (paths and votes)', 'where it lives', 'owner reaction'];
const SID = /^[A-Za-z0-9._:-]+$/, HASH_RE = /^\S+ HASH (\S+) sha256:([0-9a-f]{64}) bytes=(\d+)$/gm;
class Fail extends Error { constructor(m, code = 1) { super(m); this.code = code; } }
const usage = (m) => { throw new Fail(m, 64); }, out = (s) => process.stdout.write(s + '\n');
const now = () => new Date().toISOString(), pad = (n) => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
function parse(argv) { // --flag value; a flag with no value (or followed by another --flag) gets ''
  const pos = [], fl = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = argv[i + 1];
    if (!a.startsWith('--')) pos.push(a); else if (a === '--verify') fl.verify = true;
    else if (v === undefined || v.startsWith('--')) fl[a.slice(2)] = ''; else { fl[a.slice(2)] = v; i++; }
  }
  return { pos, fl };
}
const mibHome = () => { const h = process.env.MIB_HOME || path.join(os.homedir(), 'make-it-better'); return h.startsWith('~/') ? path.join(os.homedir(), h.slice(2)) : path.resolve(h); };
function repoName(fl) { // the main checkout's name, also from inside a worktree
  let r = fl.repo || (process.env.CLAUDE_PROJECT_DIR ? path.basename(process.env.CLAUDE_PROJECT_DIR) : '');
  try { r ||= ((c) => path.basename(path.basename(c) === '.git' ? path.dirname(c) : c))(execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); } catch { r ||= path.basename(process.cwd()); }
  if (!/^[A-Za-z0-9._-]+$/.test(r)) usage(`bad repo name "${r}": pass --repo <name>`);
  return r;
}
const ls = (d) => { try { return fs.readdirSync(d).map((n) => path.join(d, n)); } catch { return []; } };
const read = (d) => { try { return JSON.parse(fs.readFileSync(path.join(d, 'run.json'), 'utf8')); } catch { return null; } };
const runsIn = (base) => ls(base).map((d) => ({ d, j: read(d) })).filter((r) => r.j);
const allRuns = () => ls(mibHome()).flatMap(runsIn);
const readLog = (d) => { try { return fs.readFileSync(path.join(d, 'LOG.md'), 'utf8'); } catch { return ''; } };
const log = (d, line) => fs.appendFileSync(path.join(d, 'LOG.md'), `${now()} ${line}\n`);
function save(d, j) { const f = path.join(d, 'run.json'); fs.writeFileSync(f + '.tmp', JSON.stringify(j, null, 2) + '\n'); fs.renameSync(f + '.tmp', f); }
function locate(id, fl) {
  if (!id) usage('missing <run>');
  const c = id.includes('/') ? [path.resolve(id)] : [path.join(mibHome(), repoName(fl), id), ...ls(mibHome()).map((b) => path.join(b, id))];
  const d = c.find((x) => read(x)); if (!d) throw new Fail(`no run ${id} under ${mibHome()}`);
  return { d, j: read(d) };
}
const open = (r) => { if (r.j.finished === true) throw new Fail(`run ${r.j.run} is finished`); return r; };
const owned = (sid, except) => allRuns().find((r) => r.j.session_id === sid && r.j.finished !== true && r.j.run !== except);
function value(k, v) {
  if (k === 'state' && v === 'done') usage('state done is set by finish');
  if (k === 'stage' && v === 'B') usage('stage B is set by go'); if (k === 'proof_ok' && v === 'true' && process.env.MIB_CHECK_PROOF !== '1') usage('proof_ok true is set by check-proof.mjs');
  if (ENUMS[k]) { if (!ENUMS[k].includes(v)) usage(`${k} must be one of: ${ENUMS[k].join(', ')}`); return k === 'proof_ok' ? v === 'true' : v; }
  if (k === 'attempts') { if (!/^[0-3]$/.test(v)) usage('attempts must be 0 to 3'); return Number(v); }
  if (k === 'session_id' && !SID.test(v)) usage('session_id must match [A-Za-z0-9._:-]+');
  if (FREE.includes(k)) return v === '' || v === 'null' ? null : v;
  return usage(`${k} cannot be set. Settable: ${[...Object.keys(ENUMS), ...FREE].join(', ')}`);
}
function init(fl) {
  if (!/^[a-z0-9][a-z0-9-]{0,59}$/.test(fl.target || '')) usage('--target needs a slug: a-z, 0-9 and -, at most 60 characters');
  if (!SID.test(fl.session || '') || fl.session.includes('CLAUDE_SESSION_ID')) usage('--session is empty or was not substituted');
  for (const k of ['type', 'size', 'goal', 'mode']) if (fl[k] !== undefined) value(k, fl[k]);
  const o = owned(fl.session); if (o) throw new Fail(`session ${fl.session} already owns open run ${o.j.run} (${o.d}): resume it or finish it`);
  const base = path.join(mibHome(), repoName(fl));
  let run = `${today()}-${fl.target}`;
  for (let n = 2; fs.existsSync(path.join(base, run)); n++) run = `${today()}-${fl.target}-${n}`;
  const d = path.join(base, run); fs.mkdirSync(d, { recursive: true });
  save(d, { run, target: fl.target, type: fl.type || null, size: fl.size || null, goal: fl.goal || null, mode: fl.mode || null,
    session_id: fl.session, stage: 'A', state: 'working', go_recorded: false, go_source: null, attempts: 0, verdict: null,
    outcome: null, proof_ok: false, branch: null, worktree: null, pack_url: null, started: now(), finished: false });
  fs.writeFileSync(path.join(d, 'LOG.md'), `# make-it-better run ${run}\n\n`);
  log(d, `INIT target=${fl.target} session=${fl.session} repo=${path.basename(base)}`);
  out(`INIT ${run} ${d}`);
}
function step(d, j) {
  const has = (f) => fs.existsSync(path.join(d, f));
  if (j.state === 'stopped') return 'stopped';
  if (!has('RULES.md')) return '0-start'; if (!has('AUDIT.md')) return '1-look';
  if (!/ HASH HYPOTHESIS\.md /.test(readLog(d))) return '2-frame';
  if (j.mode !== 'directed' && !has('IDEAS.md')) return '3-ideas'; if (!has('CHANGE.md')) return '4-pick';
  if (['ADOPTED', 'KEPT OLD', 'BLOCKED', 'STOPPED', 'BUILT'].includes(j.outcome)) return '8-close';
  if (j.proof_ok !== true || j.verdict !== 'WIN') return '5-prove';
  return j.go_recorded ? '7-build' : '6-go';
}
function status(fl) {
  const repo = repoName(fl), base = path.join(mibHome(), repo);
  const runs = runsIn(base).filter((r) => r.j.finished !== true).sort((a, b) => String(b.j.started).localeCompare(String(a.j.started)));
  out(`STATUS repo=${repo} home=${mibHome()} open=${runs.length}`);
  for (const { d, j } of runs) {
    const who = !fl.session ? 'unknown' : j.session_id === fl.session ? 'this' : 'other';
    out(`RUN ${j.run} owner=${who} state=${j.state} stage=${j.stage} step=${step(d, j)} target=${j.target} type=${j.type} size=${j.size} go_recorded=${j.go_recorded} proof_ok=${j.proof_ok} folder=${d}`);
  }
  ledgerShow({ repo, last: '5' });
}
function set(pos, fl) {
  const [id, k, ...rest] = pos; if (!k || !rest.length) usage('set <run> <field> <value>');
  const r = open(locate(id, fl)), v = value(k, rest.join(' '));
  if (k === 'session_id') { const o = owned(v, r.j.run); if (o) throw new Fail(`session ${v} already owns open run ${o.j.run}`); }
  r.j[k] = v; if (k === 'stage') Object.assign(r.j, { go_recorded: false, go_source: null }); if (k === 'verdict' && process.env.MIB_CHECK_PROOF !== '1') r.j.proof_ok = false; // a hand-set verdict needs a new check-proof
  save(r.d, r.j); log(r.d, `SET ${k}=${v}`); out(`SET ${r.j.run} ${k}=${v}`);
}
function go(pos, fl) {
  if (!['argument', 'chat'].includes(fl.source)) usage('go needs --source argument|chat');
  const r = open(locate(pos[0], fl));
  if (r.j.proof_ok !== true || r.j.verdict !== 'WIN') throw new Fail(`go needs proof_ok true and verdict WIN (now ${r.j.proof_ok}, ${r.j.verdict})`);
  Object.assign(r.j, { go_recorded: true, go_source: fl.source, stage: 'B', state: 'working' });
  save(r.d, r.j); log(r.d, `GO source=${fl.source}`); out(`GO ${r.j.run} source=${fl.source} stage=B`);
}
function finish(pos, fl) {
  const r = open(locate(pos[0], fl));
  if (!r.j.outcome) throw new Fail(`set the outcome before finish: set ${r.j.run} outcome <${ENUMS.outcome.join('|')}>`);
  const lf = path.join(path.dirname(r.d), 'LEDGER.md'), row = `| ${r.j.run.slice(0, 10)} | ${r.j.target} |`; // the log line alone can be typed by hand
  if (!/ LEDGER ADD /.test(readLog(r.d)) || !(fs.existsSync(lf) && fs.readFileSync(lf, 'utf8').includes(row))) throw new Fail(`add the ledger row before finish: ledger add --run ${r.j.run}`);
  Object.assign(r.j, { finished: true, state: r.j.state === 'stopped' ? 'stopped' : 'done' });
  save(r.d, r.j); log(r.d, `FINISH outcome=${r.j.outcome} state=${r.j.state}`); out(`FINISH ${r.j.run} outcome=${r.j.outcome} state=${r.j.state}`);
}
function hash(pos, fl) {
  const [id, file] = pos; if (!file) usage('hash <run> <file> [--verify]');
  const r = locate(id, fl), abs = path.resolve(r.d, file), rel = path.relative(r.d, abs);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel) || /\s/.test(rel)) usage('the file must sit inside the run folder and have no spaces in its path');
  if (!fs.existsSync(abs)) throw new Fail(`no file ${rel} in ${r.d}`);
  const buf = fs.readFileSync(abs), sha = (b) => crypto.createHash('sha256').update(b).digest('hex'), h = sha(buf);
  const prev = [...readLog(r.d).matchAll(HASH_RE)].filter((m) => m[1] === rel).at(-1);
  if (fl.verify && !prev) throw new Fail(`no hash line for ${rel} in LOG.md`);
  if (fl.verify && prev[2] !== h) throw new Fail(`${rel} changed since its last lock (logged ${prev[2]}, now ${h})`);
  if (fl.verify) return out(`HASH OK ${rel} sha256:${h} bytes=${buf.length}`);
  open(r);
  if (rel === 'HYPOTHESIS.md' && !prev && fs.existsSync(path.join(r.d, 'IDEAS.md'))) throw new Fail('IDEAS.md exists before the first HYPOTHESIS.md lock: lock the hypothesis before writing ideas');
  if (prev && (buf.length < Number(prev[3]) || sha(buf.subarray(0, Number(prev[3]))) !== prev[2])) throw new Fail(`${rel} was edited above its last lock: only appending is allowed`);
  log(r.d, `HASH ${rel} sha256:${h} bytes=${buf.length}`); out(`HASH ${rel} sha256:${h} bytes=${buf.length}`);
}
const cell = (s) => (s === undefined || s === null || String(s).trim() === '' ? '-' : String(s).replace(/\s+/g, ' ').trim().replace(/\|/g, '\\|'));
const cells = (row) => row.slice(2, -2).split(' | '), ledgerFile = (fl) => path.join(mibHome(), repoName(fl), 'LEDGER.md');
const ledgerLines = (f) => { try { return fs.readFileSync(f, 'utf8').split('\n'); } catch { return []; } }, isRow = (l) => l.startsWith('| ') && !l.startsWith('| date |');
function ledgerAdd(fl) {
  let { date, target, verdict, outcome } = fl, r, f = ledgerFile(fl);
  if (fl.run) { r = open(locate(fl.run, fl)); f = path.join(path.dirname(r.d), 'LEDGER.md');
    date ||= r.j.run.slice(0, 10); target ||= r.j.target; verdict ||= r.j.verdict || ''; outcome ||= r.j.outcome || '';
    const rd = (n, re) => { try { const m = fs.readFileSync(path.join(r.d, n), 'utf8').match(re); return m && (re.global ? m.map((l) => l.slice(5)).join(', ') : m[1]); } catch { return undefined; } };
    fl.problem ??= rd('HYPOTHESIS.md', /^- Problem: (.+)$/m); fl.change ??= rd('CHANGE.md', /^- Change: (.+)$/m); // empty cells come from the run's files
    fl.files ??= rd('PROOF.md', /^FILE .+$/gm); fl.proof ??= rd('PROOF.md', /^(TALLY .+)$/m); fl.where ??= r.j.pack_url || undefined; }
  if (!target) usage('ledger add needs --run <run> or --target <slug>'); if (verdict) value('verdict', verdict);
  if (!outcome) throw new Fail('outcome not set: set it on the run or pass --outcome'); value('outcome', outcome);
  if (!fs.existsSync(f)) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, `# make-it-better ledger: ${path.basename(path.dirname(f))}\n\n| ${COLS.join(' | ')} |\n|${COLS.map(() => '---').join('|')}|\n`); }
  const L = ledgerLines(f), i = r && / LEDGER ADD /.test(readLog(r.d)) ? L.findLastIndex((l) => l.startsWith(`| ${date} | ${target} |`)) : -1; // A32: one row per run
  if (i >= 0) fl.reaction ??= cells(L[i])[9];
  const row = `| ${[date || today(), target, fl.problem, fl.change, fl.files, verdict, outcome, fl.proof, fl.where, fl.reaction].map(cell).join(' | ')} |`;
  if (i >= 0) { L[i] = row; fs.writeFileSync(f, L.join('\n')); log(r.d, `LEDGER UPDATE ${f}`); return (out(`LEDGER UPDATE ${f}`), out(row)); }
  fs.appendFileSync(f, row + '\n'); if (r) log(r.d, `LEDGER ADD ${f}`);
  out(`LEDGER ADD ${f}`); out(row);
}
function ledgerReact(fl) {
  if (!fl.target || !fl.reaction) usage('ledger react --target <slug> --reaction <text>'); const f = ledgerFile(fl), lines = ledgerLines(f);
  const i = lines.findLastIndex((l) => isRow(l) && cells(l)[1] === fl.target && cells(l)[9] === '-');
  if (i < 0) throw new Fail(`no row for ${fl.target} waits for an owner reaction in ${f}`);
  const c = cells(lines[i]); c[9] = cell(fl.reaction); lines[i] = `| ${c.join(' | ')} |`;
  fs.writeFileSync(f, lines.join('\n')); out(`LEDGER REACT ${fl.target} ${c[9]}`);
}
function ledgerShow(fl) {
  const f = ledgerFile(fl), n = Number(fl.last || (fl.target ? 3 : 5)); if (!Number.isInteger(n) || n < 1) usage('--last needs a positive whole number');
  const rows = ledgerLines(f).filter((l) => isRow(l) && (!fl.target || cells(l)[1] === fl.target)), shown = rows.slice(-n);
  out(`LEDGER ${f} rows=${shown.length}/${rows.length}`); if (shown.length) { out(`| ${COLS.join(' | ')} |`); shown.forEach((l) => out(l)); }
}
function selfTest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mib-run-test-')); let fails = 0;
  const t = (args, want, re) => { const p = spawnSync(process.execPath, [SELF, ...args, '--repo', 'demo'], { encoding: 'utf8', env: { ...process.env, MIB_HOME: tmp } });
    const ok = p.status === want && (!re || re.test(p.stdout.trim())); if (!ok) fails++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${p.status} ${args.join(' ')}${ok ? '' : ` :: ${(p.stdout + p.stderr).trim()}`}`); return p.stdout.trim(); };
  try {
    const [, id, dir] = t(['init', '--target', 'login', '--session', 's1', '--type', 'app'], 0, /^INIT \d{4}-\d\d-\d\d-login \//).split(' ');
    const w = (f, s, add) => (add ? fs.appendFileSync : fs.writeFileSync)(path.join(dir, f), s);
    t(['init', '--target', 'other', '--session', 's1'], 1); t(['init', '--target', 'x y', '--session', 's2'], 64);
    t(['init', '--target', 'x', '--session'], 64); t(['init', '--target', 'x', '--session', 's2', '--size', 'Huge'], 64);
    t(['status', '--session', 's1'], 0, new RegExp(`RUN ${id} owner=this state=working stage=A step=0-start target=login type=app`));
    t(['status', '--session', 'zz'], 0, /owner=other/); t(['set', id, 'size', 'Huge'], 64); t(['set', id, 'go_recorded', 'true'], 64);
    t(['set', id, 'state', 'done'], 64); t(['set', id, 'verdict', 'NO', 'CLEAR', 'WIN'], 0, /verdict=NO CLEAR WIN$/);
    w('HYPOTHESIS.md', 'part 1\n'); t(['hash', id, 'HYPOTHESIS.md'], 0, /^HASH HYPOTHESIS\.md sha256:[0-9a-f]{64} bytes=7$/);
    t(['hash', id, '../x'], 64); w('HYPOTHESIS.md', 'part 2\n', true); t(['hash', id, 'HYPOTHESIS.md', '--verify'], 1);
    t(['hash', id, 'HYPOTHESIS.md'], 0, /bytes=14$/); t(['hash', id, 'HYPOTHESIS.md', '--verify'], 0, /^HASH OK /);
    w('HYPOTHESIS.md', 'part X\npart 2\n'); t(['hash', id, 'HYPOTHESIS.md'], 1);
    t(['go', id, '--source', 'chat'], 1); t(['go', id, '--source', 'email'], 64);
    t(['set', id, 'proof_ok', 'true'], 64); process.env.MIB_CHECK_PROOF = '1'; t(['set', id, 'proof_ok', 'true'], 0); delete process.env.MIB_CHECK_PROOF; t(['set', id, 'verdict', 'WIN'], 0); t(['go', id, '--source', 'chat'], 1); process.env.MIB_CHECK_PROOF = '1'; t(['set', id, 'proof_ok', 'true'], 0); delete process.env.MIB_CHECK_PROOF;
    t(['go', id, '--source', 'chat'], 0, /^GO .* source=chat stage=B$/); t(['set', id, 'stage', 'B'], 64);
    t(['finish', id], 1); t(['set', id, 'outcome', 'BUILT'], 0); t(['finish', id], 1);
    t(['ledger', 'add', '--run', id, '--change', 'a | b'], 0, /\| login \| - \| a \\\| b \| - \| WIN \| BUILT \| - \| - \| - \|$/);
    t(['ledger', 'add', '--run', id], 0, /^LEDGER UPDATE [\s\S]*\| WIN \| BUILT \| - \| - \| - \|$/); t(['ledger', 'react', '--target', 'login', '--reaction', 'praise'], 0);
    t(['ledger', 'add', '--run', id], 0, /\| praise \|$/);
    t(['ledger', 'react', '--target', 'login', '--reaction', 'less'], 1);
    t(['finish', id], 0, /^FINISH .* outcome=BUILT state=done$/); t(['set', id, 'state', 'stopped'], 1);
    t(['status', '--session', 's1'], 0, /open=0\n.*rows=1\/1[\s\S]*\| praise \|$/); t(['ledger', 'show', '--target', 'nope'], 0, /rows=0\/0$/);
    const d2 = t(['init', '--target', 'login', '--session', 's2'], 0, /-login-2 /).split(' ')[2];
    fs.writeFileSync(path.join(d2, 'HYPOTHESIS.md'), 'h\n'); fs.writeFileSync(path.join(d2, 'IDEAS.md'), 'i\n');
    t(['hash', d2, 'HYPOTHESIS.md'], 1); t(['set', d2, 'session_id', 's3'], 0); t(['bogus'], 64);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  console.log(fails ? `run.mjs self-test FAILED ${fails}` : 'run.mjs self-test OK'); return fails ? 1 : 0;
}
function main(argv) {
  const [cmd, ...rest] = argv;
  if (!cmd || argv.includes('--help')) { out(fs.readFileSync(SELF, 'utf8').split('\n').slice(1, 15).map((l) => l.replace(/^\/\/ ?/, '')).join('\n')); return cmd ? 0 : 64; }
  if (cmd === '--self-test') return selfTest();
  const { pos, fl } = parse(rest);
  const cmds = { init: () => init(fl), status: () => status(fl), set: () => set(pos, fl), go: () => go(pos, fl), finish: () => finish(pos, fl), hash: () => hash(pos, fl),
    ledger: () => ({ add: ledgerAdd, react: ledgerReact, show: ledgerShow }[pos[0]] || (() => usage('ledger add|react|show')))(fl) };
  (cmds[cmd] || (() => usage(`unknown command ${cmd}`)))(); return 0;
}
try { process.exitCode = main(process.argv.slice(2)); } catch (e) {
  out(`ERROR: ${e instanceof Fail ? e.message : `internal: ${e.message}`}`); if (e.code === 64) out('usage: node run.mjs --help');
  process.exitCode = e instanceof Fail ? e.code : 1;
}
