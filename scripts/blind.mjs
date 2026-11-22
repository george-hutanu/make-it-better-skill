#!/usr/bin/env node
// blind.mjs: blind X/Y labelling of a pair, and the vote count for pairwise judges. No dependencies.
// pair <before> <after> <outdir> [--tag touched|context] [--seed S] [--labels before,after] [--prompt F]
//   X and Y are drawn at random per pair (stable for one --seed and pair id). PNGs are re-encoded, or
//   chunk-stripped when png.mjs cannot decode them, so no tEXt/iTXt/zTXt/eXIf/tIME or other metadata
//   remains; any other file is copied as X.txt / Y.txt. Writes X, Y, key.json and prompt.md (F, then the
//   pair block). Prints "PAIR <id> <outdir>". The pair id is the basename of <outdir>.
// tally <judges dir> [--size Small|Medium|Large]  Reads <pair>/raw-j<N>-o<1|2>.txt in every subfolder
//   with key.json. Prints one PAIR line per pair, then "TALLY <WIN|NO CLEAR WIN|LOSS> touched=.. won=..
//   lost=.. tied=.." (or "PICK <label|NONE> ..." when the labels are not before,after); writes tally.json.
// Win rule (contract section 4): a flip or SAME is a tie; a pair is won when more than half the judges
//   prefer the after in both orders and none prefers the before (2 judges: both); a 1-after 1-tie split
//   of 2 judges is NEED-TIEBREAK; the judge with the lowest after score must score the after 0.5 or more
//   above the before. WIN: most touched pairs won, none lost, no context pair lost. LOSS: a touched pair lost.
// Exit: 0 done, 1 ERROR: lines, 64 usage. Also --help, --self-test.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url'; import { isPng, decode, encode, strip } from './png.mjs';
export const MARGIN = 0.5; // house rule (contract section 4): lowest judge's after score over its before score
const NEED = { Small: 2, Medium: 3, Large: 3 }; // judges per pair, contract section 4
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const RAW = /^raw-(j\d+)-o([12])\.txt$/;
export function pair(before, after, out, o = {}) {
  const id = path.basename(path.resolve(out)), labels = (o.labels || 'before,after').split(',');
  const src = [before, after].map(f => fs.readFileSync(f)), png = src.map(isPng);
  if (labels.length !== 2 || labels[0] === labels[1]) throw new Error('--labels needs two different names');
  if (png[0] !== png[1]) throw new Error('one file is a PNG and the other is not');
  const norm = png[0] ? src.map(b => { try { const d = decode(b); return encode(d.width, d.height, d.data); } catch { return strip(b).buf; } }) : src;
  if (png[0]) { const [a, b] = norm.map(b => decode2size(b)); if (a !== b) throw new Error(`sizes differ: ${a} and ${b}`); }
  const flip = o.seed != null ? sha(`${o.seed}:${id}`).charCodeAt(0) % 2 : crypto.randomInt(2);
  const ext = png[0] ? '.png' : '.txt', xi = flip, yi = 1 - flip, now = new Date();
  fs.mkdirSync(out, { recursive: true });
  for (const [n, i] of [['X', xi], ['Y', yi]]) { const f = path.join(out, n + ext); fs.writeFileSync(f, norm[i]); fs.utimesSync(f, now, now); }
  const base = o.prompt ? fs.readFileSync(o.prompt, 'utf8') : '';
  fs.writeFileSync(path.join(out, 'prompt.md'), `${base}${base && !base.endsWith('\n') ? '\n' : ''}\n## This pair\nPair: ${id}\n` +
    `Order 1: first X${ext}, then Y${ext}. Order 2: first Y${ext}, then X${ext}.\nOpen only X${ext} and Y${ext}.\n` +
    `Start your reply with these 5 lines:\nPAIR: ${id}\nORDER: <1 or 2>\nVOTE: <X, Y or SAME>\nSCORE X: <0 to 10>\nSCORE Y: <0 to 10>\n`);
  const key = { pair: id, tag: o.tag || 'touched', kind: png[0] ? 'png' : 'text', ext, labels, X: labels[xi], Y: labels[yi],
    sources: { [labels[0]]: path.resolve(before), [labels[1]]: path.resolve(after) },
    sha256: { [labels[0]]: sha(src[0]), [labels[1]]: sha(src[1]) }, seed: o.seed ?? null,
    prompt_sha256: o.prompt ? sha(base) : null, created: now.toISOString() };
  fs.writeFileSync(path.join(out, 'key.json'), JSON.stringify(key, null, 2) + '\n');
  return key;
}
const decode2size = b => { try { const d = decode(b); return `${d.width}x${d.height}`; } catch { return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`; } };
const field = (text, name) => (text.match(new RegExp(`^[\\s>*_#-]*${name.replace(' ', '\\s+')}[\\s*_]*:[\\s*_]*([A-Za-z0-9._-]+)`, 'im')) || [])[1];
function readPair(dir, rel, size, E) {
  const key = JSON.parse(fs.readFileSync(path.join(dir, 'key.json'), 'utf8')), n0 = E.length;
  for (const f of ['prompt.md', 'X' + key.ext, 'Y' + key.ext]) if (!fs.existsSync(path.join(dir, f))) E.push(`${rel}/${f} is missing`);
  const files = fs.readdirSync(dir).filter(f => RAW.test(f)), judges = [...new Set(files.map(f => f.match(RAW)[1]))].sort();
  if (!judges.length) { E.push(`${rel} has no raw judge replies`); return null; }
  const seen = new Map(), votes = {}, created = Date.parse(key.created);
  if (files.some(f => fs.statSync(path.join(dir, f)).mtimeMs < created - 2000)) { E.push(`${rel} has raw replies older than the pair (key.json created ${key.created})`); return null; }
  for (const j of judges) for (const o of ['1', '2']) {
    const f = `raw-${j}-o${o}.txt`, p = path.join(dir, f);
    if (!fs.existsSync(p)) { E.push(`${rel}/${f} is missing`); continue; }
    const text = fs.readFileSync(p, 'utf8'), v = (field(text, 'VOTE') || '').toUpperCase(), sx = +field(text, 'SCORE X'), sy = +field(text, 'SCORE Y');
    const bad = seen.has(text.trim()) ? `is a copy of ${seen.get(text.trim())}` : field(text, 'PAIR') !== key.pair ? `: PAIR is not ${key.pair}`
      : field(text, 'ORDER') !== o ? `: ORDER is not ${o}` : !['X', 'Y', 'SAME'].includes(v) ? ': no VOTE line with X, Y or SAME'
      : ![sx, sy].every(s => s >= 0 && s <= 10) ? ': SCORE X and SCORE Y must be 0 to 10' : '';
    if (bad) { E.push(`${rel}/${f}${bad.startsWith(':') ? '' : ' '}${bad}`); continue; }
    seen.set(text.trim(), f);
    (votes[j] ||= []).push({ v: v === 'SAME' ? 'same' : key[v], [key.X]: sx, [key.Y]: sy });
  }
  if (size && NEED[size] && judges.length < NEED[size]) E.push(`${rel} has ${judges.length} judges; ${size} needs ${NEED[size]}`);
  return E.length > n0 ? null : { key, votes };
}
export function judgePair({ key, votes }) {
  const [base, cand] = key.labels, js = Object.values(votes), n = js.length;
  const each = js.map(([a, b]) => ({ pref: a.v === b.v && a.v !== 'same' ? (a.v === cand ? 'A' : 'B') : 'T',
    c: (a[cand] + b[cand]) / 2, b: (a[base] + b[base]) / 2 }));
  const A = each.filter(e => e.pref === 'A').length, B = each.filter(e => e.pref === 'B').length;
  const low = each.reduce((m, e) => (e.c < m.c || (e.c === m.c && e.c - e.b < m.c - m.b) ? e : m));
  let result = A * 2 > n && B === 0 ? (low.c - low.b >= MARGIN - 1e-9 ? 'WON' : 'TIE') : B * 2 > n && A === 0 ? 'LOST'
    : n === 2 && A + B === 1 && (A === 1 || key.labels.join() !== 'before,after') ? 'NEED-TIEBREAK' : 'TIE'; // a pick is symmetric
  return { id: key.pair, tag: key.tag, labels: key.labels, n, A, B, T: n - A - B, low: [low.b, low.c], result };
}
export function tally(dir, size) {
  const E = [], rel = path.basename(path.resolve(dir)), pairs = []; if (fs.existsSync(path.join(dir, 'key.json'))) E.push(`${dir} is one pair; pass the folder that holds the pairs`);
  for (const d of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, d), r = fs.existsSync(path.join(p, 'key.json')) && readPair(p, `${rel}/${d}`, size, E); if (r) pairs.push(judgePair(r));
  }
  const lines = pairs.map(p => `PAIR ${p.id} ${p.tag} judges=${p.n} ${p.labels[1]}=${p.A} ${p.labels[0]}=${p.B} tie=${p.T} ` +
    `lowest=${p.low[0].toFixed(2)}->${p.low[1].toFixed(2)} result=${p.labels.join() === 'before,after' || !/WON|LOST/.test(p.result) ? p.result : p.labels[p.result === 'WON' ? 1 : 0]}`);
  const t = pairs.filter(p => p.tag === 'touched'), c = r => t.filter(p => p.result === r).length;
  let verdict, line;
  if (pairs.length && pairs[0].labels.join() !== 'before,after') {
    const wins = {}; for (const p of pairs) if (p.result === 'WON' || p.result === 'LOST') { const w = p.labels[p.result === 'WON' ? 1 : 0]; wins[w] = (wins[w] || 0) + 1; }
    const top = Object.entries(wins).sort((a, b) => b[1] - a[1]);
    verdict = top.length && (top.length === 1 || top[0][1] > top[1][1]) ? top[0][0] : 'NONE';
    line = `PICK ${verdict} pairs=${pairs.length} wins=${top.map(([k, v]) => `${k}:${v}`).join(',') || 'none'}`;
  } else {
    const contextLost = pairs.some(p => p.tag === 'context' && p.result === 'LOST');
    verdict = c('LOST') ? 'LOSS' : t.length && c('WON') * 2 > t.length && !contextLost ? 'WIN' : 'NO CLEAR WIN';
    line = `TALLY ${verdict} touched=${t.length} won=${c('WON')} lost=${c('LOST')} tied=${t.length - c('WON') - c('LOST')}`;
  }
  return { errors: E, pairs, lines: [...lines, line], line, verdict };
}
function selfTest() {
  const ok = [], t = (name, got, want) => { const pass = got === want; ok.push(pass); console.log(`${pass ? 'ok' : 'FAILED'} ${name}: ${got}`); };
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blind-')), img = Buffer.alloc(4 * 4 * 4, 200), img2 = Buffer.from(img); img2[0] = 1;
  const meta = [['tEXt', 'Comment\0after'], ['iTXt', 'k\0\0\0\0\0v'], ['zTXt', 'k\0\0x'], ['eXIf', 'MM'], ['tIME', Buffer.alloc(7)]];
  fs.writeFileSync(path.join(tmp, 'b.png'), encode(4, 4, img, meta)); fs.writeFileSync(path.join(tmp, 'a.png'), encode(4, 4, img2, meta));
  const mk = (id, o = {}) => pair(path.join(tmp, 'b.png'), path.join(tmp, 'a.png'), path.join(tmp, 'j', id), o);
  t('a fixed seed gives stable labels', mk('p1', { seed: 7 }).X === mk('p1', { seed: 7 }).X, true);
  t('both labellings occur over 8 pair ids', new Set([...Array(8)].map((_, i) => mk('s' + i, { seed: 7 }).X)).size, 2);
  const x = fs.readFileSync(path.join(tmp, 'j', 'p1', 'X.png')), types = [];
  for (let p = 8; p < x.length; p += 12 + x.readUInt32BE(p)) types.push(x.toString('latin1', p + 4, p + 8));
  t('PNG metadata chunks are gone', types.join(','), 'IHDR,IDAT,IEND');
  fs.writeFileSync(path.join(tmp, 'b.md'), 'old'); fs.writeFileSync(path.join(tmp, 'a.md'), 'new');
  const kt = pair(path.join(tmp, 'b.md'), path.join(tmp, 'a.md'), path.join(tmp, 'txt', 't1'), { seed: 1 });
  t('a text pair is copied as X.txt', fs.readFileSync(path.join(tmp, 'txt', 't1', 'X.txt'), 'utf8'), kt.X === 'after' ? 'new' : 'old');
  // vote(prefer): 'after' | 'before' | 'first' (a position-biased flip) | 'same'
  const run = (cases, size = 'Small') => {
    fs.rmSync(path.join(tmp, 'j', 'v-1'), { recursive: true, force: true });
    const key = mk('v-1', { seed: 3 }), d = path.join(tmp, 'j', 'v-1');
    cases.forEach(([prefer, sa, sb], i) => ['1', '2'].forEach(o => {
      const v = prefer === 'same' ? 'SAME' : prefer === 'first' ? (o === '1' ? 'X' : 'Y') : key.X === prefer ? 'X' : 'Y';
      fs.writeFileSync(path.join(d, `raw-j${i + 1}-o${o}.txt`), `PAIR: v-1\nORDER: ${o}\nVOTE: ${v}\nSCORE X: ${key.X === 'after' ? sa : sb}\nSCORE Y: ${key.X === 'after' ? sb : sa}\nnote ${i}${o}\n`);
    }));
    const r = tally(path.join(tmp, 'j'), size), p = r.pairs.find(q => q.id === 'v-1');
    return r.errors.length ? r.errors[0] : p.result;
  };
  for (const f of fs.readdirSync(path.join(tmp, 'j'))) if (f !== 'v-1') fs.rmSync(path.join(tmp, 'j', f), { recursive: true });
  t('2 judges both after', run([['after', 8, 6], ['after', 7.5, 6]]), 'WON');
  t('a flip is a tie and asks for a tie-break', run([['after', 8, 6], ['first', 8, 6]]), 'NEED-TIEBREAK');
  t('tie-break judge for after wins (3-judge rule)', run([['after', 8, 6], ['first', 8, 6], ['after', 8, 7]]), 'WON');
  t('3 judges, one prefers the before', run([['after', 8, 6], ['after', 8, 6], ['before', 6, 8]], 'Medium'), 'TIE');
  t('lowest judge margin under 0.5', run([['after', 8, 6], ['after', 6.2, 6]]), 'TIE');
  t('both judges prefer the before', run([['before', 5, 7], ['before', 5, 6]]), 'LOST');
  t('Medium needs 3 judges', run([['after', 8, 6], ['after', 8, 6]], 'Medium'), 'j/v-1 has 2 judges; Medium needs 3');
  t('SAME in both orders is a tie', run([['same', 7, 7], ['after', 8, 6]]), 'NEED-TIEBREAK');
  t('a pick tie-break works for the first label too', judgePair({ key: { pair: 'p', tag: 'touched', labels: ['r1', 'r2'] }, votes: { j1: [{ v: 'r1', r1: 7, r2: 6 }, { v: 'r1', r1: 7, r2: 6 }], j2: [{ v: 'r1', r1: 7, r2: 6 }, { v: 'r2', r1: 6, r2: 7 }] } }).result, 'NEED-TIEBREAK');
  run([['after', 8, 6], ['after', 8, 6]]); fs.rmSync(path.join(tmp, 'j', 'v-1', 'raw-j2-o2.txt'));
  t('a missing raw reply is an error', tally(path.join(tmp, 'j'), 'Small').errors[0], 'j/v-1/raw-j2-o2.txt is missing');
  run([['after', 8, 6], ['after', 8, 6]]); t('the verdict line', tally(path.join(tmp, 'j'), 'Small').line, 'TALLY WIN touched=1 won=1 lost=0 tied=0');
  fs.rmSync(tmp, { recursive: true, force: true }); const pass = ok.every(Boolean); console.log(pass ? 'SELF-TEST OK' : 'SELF-TEST FAILED'); return pass ? 0 : 1;
}
function main(argv) {
  const usage = 'usage: node blind.mjs pair <before> <after> <outdir> [--tag touched|context] [--seed S] [--labels a,b] [--prompt F]\n' +
    '       node blind.mjs tally <judges dir> [--size Small|Medium|Large] | --help | --self-test';
  if (argv[0] === '--help') { console.log(usage); return 0; }
  if (argv[0] === '--self-test') return selfTest();
  const o = {}, pos = [];
  for (let i = 1; i < argv.length; i++) if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[++i]; else pos.push(argv[i]);
  const okFlags = argv[0] === 'pair' ? ['tag', 'seed', 'labels', 'prompt'] : ['size'];
  if (!['pair', 'tally'].includes(argv[0]) || pos.length !== (argv[0] === 'pair' ? 3 : 1) || Object.entries(o).some(([k, v]) => !okFlags.includes(k) || v === undefined)
    || (o.tag && !['touched', 'context'].includes(o.tag)) || (o.size && !NEED[o.size])) { console.error(usage); return 64; }
  try {
    if (argv[0] === 'pair') { const k = pair(...pos, o); console.log(`PAIR ${k.pair} ${pos[2]}`); return 0; }
    let size = o.size;
    try { size ||= JSON.parse(fs.readFileSync(path.join(pos[0], '..', 'run.json'), 'utf8')).size; } catch { /* no run.json: no judge count check */ }
    const r = tally(pos[0], size);
    if (r.errors.length) { r.errors.forEach(e => console.log(`ERROR: ${e}`)); return 1; }
    fs.writeFileSync(path.join(pos[0], 'tally.json'), JSON.stringify({ size: size || null, pairs: r.pairs, line: r.line }, null, 2) + '\n');
    console.log(r.lines.join('\n')); return 0;
  } catch (e) { console.log(`ERROR: ${e.message}`); return 1; }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
