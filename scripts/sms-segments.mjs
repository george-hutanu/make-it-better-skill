#!/usr/bin/env node
// sms-segments.mjs: encoding, length and segments of one SMS, counted the way carriers count them.
// usage: node sms-segments.mjs [--code] [--host <host>] [--app-hash <11 chars>] (<text> | --file <path> | -)
//   GSM-7 (GSM 03.38 basic table): 160 units in one part, 153 per part when split. Extension
//   characters (form feed ^ { } \ [ ] ~ | and the euro sign) cost 2 units and never split across parts.
//   Any other character (for example a Romanian a-breve or s-comma) switches the whole message to
//   UCS-2: 70 UTF-16 units in one part, 67 per part. --file drops one trailing newline.
// Prints: ENCODING <GSM-7|UCS-2>, CHARACTERS <n>, UNITS <n>, SEGMENTS <n>, PER_SEGMENT <n>, BYTES <n>,
//   UCS2_BECAUSE <chars> (UCS-2 only). --code checks the last line is "@<host> #<code>" (WICG
//   sms-one-time-codes) and prints CODE_LINE OK; --host also checks the host. --app-hash checks the
//   Android SMS Retriever hash is in the text and the message is 140 bytes or less (APP_HASH OK).
// Exit: 0 fine, 1 a requested check fails (ERROR: line), 64 usage. Also --help, --self-test.
import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const BASIC = new Set('@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà');
const EXT = new Set('\f^{}\\[]~|€');

export function count(text) {
  const chars = [...text], gsm = chars.every(c => BASIC.has(c) || EXT.has(c));
  const cost = gsm ? chars.map(c => (EXT.has(c) ? 2 : 1)) : chars.map(c => c.length); // UTF-16 units
  const units = cost.reduce((a, b) => a + b, 0), single = gsm ? 160 : 70, part = gsm ? 153 : 67;
  let segments = units ? 1 : 0;
  if (units > single) for (let i = 0, fill = 0; i < cost.length; i++) { if (fill + cost[i] > part) { segments++; fill = 0; } fill += cost[i]; }
  return { encoding: gsm ? 'GSM-7' : 'UCS-2', characters: chars.length, units, segments, perSegment: segments > 1 ? part : single,
    bytes: gsm ? Math.ceil(units * 7 / 8) : units * 2, because: gsm ? [] : [...new Set(chars.filter(c => !BASIC.has(c) && !EXT.has(c)))] };
}

export function report(text, o = {}) {
  const r = count(text), out = [`ENCODING ${r.encoding}`, `CHARACTERS ${r.characters}`, `UNITS ${r.units}`,
    `SEGMENTS ${r.segments}`, `PER_SEGMENT ${r.perSegment}`, `BYTES ${r.bytes}`];
  if (r.because.length) out.push(`UCS2_BECAUSE ${r.because.map(c => JSON.stringify(c).slice(1, -1)).join(' ')}`);
  if (o.code || o.host) {
    const m = text.trimEnd().split('\n').pop().match(/^@([A-Za-z0-9.-]+) #([A-Za-z0-9]+)( @[A-Za-z0-9.-]+)?$/);
    if (!m) out.push('ERROR: the last line is not "@<host> #<code>"');
    else if (o.host && m[1] !== o.host) out.push(`ERROR: the code line host is ${m[1]}, expected ${o.host}`);
    else out.push(`CODE_LINE OK @${m[1]} #${m[2]}`);
  }
  if (o.appHash) {
    if (!/^[A-Za-z0-9+/]{11}$/.test(o.appHash)) out.push('ERROR: --app-hash must be 11 characters');
    else if (!text.includes(o.appHash)) out.push(`ERROR: the app hash ${o.appHash} is not in the message`);
    else if (r.bytes > 140) out.push(`ERROR: the message is ${r.bytes} bytes; SMS Retriever needs 140 or less`);
    else out.push('APP_HASH OK');
  }
  return out;
}

function selfTest() {
  const ok = [], t = (name, got, want) => { const pass = got === want; ok.push(pass); console.log(`${pass ? 'ok' : 'FAILED'} ${name}: ${got}`); };
  const seg = s => count(s).segments, a = n => 'a'.repeat(n);
  t('GSM-7 160 is 1 part', seg(a(160)), 1); t('GSM-7 161 is 2 parts', seg(a(161)), 2);
  t('GSM-7 306 is 2 parts', seg(a(306)), 2); t('GSM-7 307 is 3 parts', seg(a(307)), 3);
  t('extension characters cost 2', count('{}[]€').units, 10); t('80 euro signs fit 1 part', seg('€'.repeat(80)), 1);
  t('an extension pair never splits (306 units, 3 parts)', seg('€'.repeat(77) + a(152)), 3);
  t('one a-breve switches to UCS-2', count('Codul tău este 123456').encoding, 'UCS-2');
  t('UCS-2 70 is 1 part', seg('ă'.repeat(70)), 1); t('UCS-2 71 is 2 parts', seg('ă'.repeat(71)), 2);
  t('UCS-2 134 is 2 parts', seg('ș'.repeat(134)), 2); t('UCS-2 135 is 3 parts', seg('ț'.repeat(135)), 3);
  t('an emoji is 2 UTF-16 units', count('\u{1F600}').units, 2);
  t('code line ok', report('Codul: 123456\n\n@driveit.ro #123456', { code: true }).at(-1), 'CODE_LINE OK @driveit.ro #123456');
  t('code line wrong host', report('x\n@a.ro #1', { host: 'b.ro' }).at(-1), 'ERROR: the code line host is a.ro, expected b.ro');
  t('app hash ok', report('Cod 123456 FA+9qCX9VSu', { appHash: 'FA+9qCX9VSu' }).at(-1), 'APP_HASH OK');
  const pass = ok.every(Boolean); console.log(pass ? 'SELF-TEST OK' : 'SELF-TEST FAILED'); return pass ? 0 : 1;
}

function main(argv) {
  const usage = 'usage: node sms-segments.mjs [--code] [--host <host>] [--app-hash <hash>] (<text> | --file <path> | -) | --help | --self-test';
  if (argv[0] === '--help') { console.log(usage); return 0; }
  if (argv[0] === '--self-test') return selfTest();
  const o = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const v = argv[i];
    if (v === '--code') o.code = true; else if (v === '--host') o.host = argv[++i]; else if (v === '--app-hash') o.appHash = argv[++i];
    else if (v === '--file') o.file = argv[++i]; else rest.push(v);
  }
  let text;
  try { text = o.file ? fs.readFileSync(o.file, 'utf8').replace(/\r?\n$/, '') : rest[0] === '-' ? fs.readFileSync(0, 'utf8').replace(/\r?\n$/, '') : rest[0]; }
  catch (e) { console.log(`ERROR: ${e.message}`); return 1; }
  if (typeof text !== 'string' || rest.length > 1 || Object.values(o).includes(undefined)) { console.error(usage); return 64; }
  const out = report(text, o); console.log(out.join('\n'));
  return out.some(l => l.startsWith('ERROR:')) ? 1 : 0;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
