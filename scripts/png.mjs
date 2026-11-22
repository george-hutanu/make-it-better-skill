#!/usr/bin/env node
// png.mjs: a small PNG reader and writer on node:zlib, with no dependencies.
// Library: header(buf) reads any PNG; decode(buf) -> {width, height, data (RGBA)} reads only 8-bit
//   RGB (colour type 2) or RGBA (type 6), non-interlaced, and throws "unsupported PNG: ..." otherwise;
//   encode(w, h, rgba, extra, filters) writes 8-bit RGBA; chunks(buf); strip(buf) keeps only
//   IHDR, PLTE, tRNS, IDAT and IEND (no text, EXIF, time or colour-profile chunk survives);
//   diff(a, b) -> {width, height, differing, total} or {sizeMismatch, a: [w, h], b: [w, h]}.
// CLI:
//   node png.mjs size <file>         prints "SIZE <w>x<h> depth <d> type <t> interlace <i>"
//   node png.mjs diff <a> <b>        prints "SAME <w>x<h>" or "DIFFERS <n> of <total> px"
//   node png.mjs strip <in> <out>    prints "STRIPPED <n> chunks <out>"
// Exit: 0 fine (diff: same), 1 a check fails (diff: differs or sizes differ; an ERROR: line), 64 usage.
// Also: --help, --self-test.
import zlib from 'node:zlib'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const KEEP = new Set(['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND']);
const CRC = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
export const crc32 = buf => { let c = -1; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
export const isPng = buf => buf.length >= 8 && buf.subarray(0, 8).equals(SIG);
export function chunks(buf) {
  if (!isPng(buf)) throw new Error('not a PNG file');
  const out = [];
  for (let p = 8; p + 12 <= buf.length;) {
    const len = buf.readUInt32BE(p), type = buf.toString('latin1', p + 4, p + 8);
    if (p + 12 + len > buf.length) throw new Error('truncated PNG');
    out.push({ type, data: buf.subarray(p + 8, p + 8 + len), raw: buf.subarray(p, p + 12 + len) });
    p += 12 + len; if (type === 'IEND') break;
  }
  if (!out.length || out[0].type !== 'IHDR') throw new Error('PNG has no IHDR chunk');
  return out;
}
export const header = (buf, d = chunks(buf)[0].data) => ({ width: d.readUInt32BE(0), height: d.readUInt32BE(4), depth: d[8], type: d[9], interlace: d[12] });
export function decode(buf) {
  const h = header(buf);
  if (h.depth !== 8 || (h.type !== 2 && h.type !== 6) || h.interlace !== 0)
    throw new Error(`unsupported PNG: bit depth ${h.depth}, colour type ${h.type}, interlace ${h.interlace}; only 8-bit RGB or RGBA, non-interlaced`);
  const bpp = h.type === 6 ? 4 : 3, stride = h.width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(chunks(buf).filter(c => c.type === 'IDAT').map(c => c.data)));
  if (raw.length < (stride + 1) * h.height) throw new Error('PNG image data is too short');
  const px = Buffer.alloc(stride * h.height);
  for (let y = 0; y < h.height; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, row = y * stride;
    if (f > 4) throw new Error(`bad PNG filter type ${f}`);
    for (let x = 0; x < stride; x++) px[row + x] = raw[src + x] + pred(px, row, stride, x, y, bpp, f);
  }
  const data = Buffer.alloc(h.width * h.height * 4);
  for (let i = 0, j = 0; i < px.length; i += bpp, j += 4) { px.copy(data, j, i, i + 3); data[j + 3] = bpp === 4 ? px[i + 3] : 255; }
  return { width: h.width, height: h.height, data };
}
const paeth = (a, b, c, p = a + b - c) => Math.abs(p - a) <= Math.abs(p - b) && Math.abs(p - a) <= Math.abs(p - c) ? a : Math.abs(p - b) <= Math.abs(p - c) ? b : c;
function pred(px, row, stride, x, y, bpp, f) { // PNG filter predictor for byte x of row y
  const a = x >= bpp ? px[row + x - bpp] : 0, b = y ? px[row - stride + x] : 0, c = y && x >= bpp ? px[row - stride + x - bpp] : 0;
  return [0, a, b, (a + b) >> 1, paeth(a, b, c)][f];
}
function chunk(type, data) {
  const t = Buffer.from(type, 'latin1'), len = Buffer.alloc(4), crc = Buffer.alloc(4);
  len.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
}

// extra: [[type, data], ...] written before IDAT. filters: true cycles filter types 0 to 4 by row (for tests).
export function encode(width, height, rgba, extra = [], filters = false, channels = 4) {
  const ih = Buffer.alloc(13), stride = width * channels;
  ih.writeUInt32BE(width, 0); ih.writeUInt32BE(height, 4); ih[8] = 8; ih[9] = channels === 4 ? 6 : 2;
  const px = Buffer.alloc(stride * height);
  for (let i = 0, j = 0; j < px.length; i += 4, j += channels) rgba.copy(px, j, i, i + channels);
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const f = filters ? y % 5 : 0, row = y * stride; raw[y * (stride + 1)] = f;
    for (let x = 0; x < stride; x++) raw[y * (stride + 1) + 1 + x] = px[row + x] - pred(px, row, stride, x, y, channels, f);
  }
  return Buffer.concat([SIG, chunk('IHDR', ih), ...extra.map(([t, d]) => chunk(t, Buffer.from(d))),
    chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
export const strip = (buf, cs = chunks(buf), kept = cs.filter(c => KEEP.has(c.type))) =>
  ({ buf: Buffer.concat([SIG, ...kept.map(c => c.raw)]), removed: cs.length - kept.length });
export function diff(a, b) {
  const A = decode(a), B = decode(b);
  if (A.width !== B.width || A.height !== B.height) return { sizeMismatch: true, a: [A.width, A.height], b: [B.width, B.height] };
  let differing = 0;
  for (let i = 0; i < A.data.length; i += 4) if (A.data.readUInt32BE(i) !== B.data.readUInt32BE(i)) differing++;
  return { width: A.width, height: A.height, differing, total: A.width * A.height };
}
function selfTest() {
  const w = 7, h = 6, img = Buffer.alloc(w * h * 4);
  for (let i = 0; i < img.length; i++) img[i] = (i * 37 + (i >> 3) * 11) & 255;
  const ok = [], t = (name, cond) => { ok.push(cond); console.log(`${cond ? 'ok' : 'FAILED'} ${name}`); };
  const p = encode(w, h, img, [['tEXt', 'Comment\0after'], ['tIME', Buffer.alloc(7)]], true);
  t('RGBA round trip with filters 0 to 4', decode(p).data.equals(img));
  const d = decode(encode(w, h, img, [], true, 3));
  t('RGB decodes with opaque alpha', d.data[3] === 255 && d.data[4] === img[4]);
  t('header size', header(p).width === 7 && header(p).height === 6);
  const s = strip(p);
  t('strip removes text and time chunks', s.removed === 2 && chunks(s.buf).every(c => KEEP.has(c.type)) && decode(s.buf).data.equals(img));
  const img2 = Buffer.from(img); img2[5] ^= 1; // one byte of pixel 1
  t('diff counts one pixel', diff(p, encode(w, h, img2)).differing === 1 && diff(p, s.buf).differing === 0);
  t('diff reports a size mismatch', diff(p, encode(1, 1, Buffer.alloc(4))).sizeMismatch === true);
  const p16 = Buffer.from(p); p16[24] = 16; // IHDR bit depth byte
  let msg = ''; try { decode(p16); } catch (e) { msg = e.message; }
  t('16-bit PNG is refused with a clear error', msg.startsWith('unsupported PNG: bit depth 16'));
  const pass = ok.every(Boolean); console.log(pass ? 'SELF-TEST OK' : 'SELF-TEST FAILED'); return pass ? 0 : 1;
}
function main(argv) {
  const usage = 'usage: node png.mjs size <file> | diff <a.png> <b.png> | strip <in.png> <out.png> | --help | --self-test';
  const [cmd, a, b] = argv;
  if (cmd === '--help') { console.log(usage); return 0; }
  if (cmd === '--self-test') return selfTest();
  if (!(cmd === 'size' && a) && !((cmd === 'diff' || cmd === 'strip') && a && b)) { console.error(usage); return 64; }
  try {
    const A = fs.readFileSync(a);
    if (cmd === 'size') { const x = header(A); console.log(`SIZE ${x.width}x${x.height} depth ${x.depth} type ${x.type} interlace ${x.interlace}`); return 0; }
    if (cmd === 'strip') { const s = strip(A); fs.writeFileSync(b, s.buf); console.log(`STRIPPED ${s.removed} chunks ${b}`); return 0; }
    const r = diff(A, fs.readFileSync(b));
    if (r.sizeMismatch) { console.log(`ERROR: sizes differ: ${r.a.join('x')} and ${r.b.join('x')}`); return 1; }
    console.log(r.differing ? `DIFFERS ${r.differing} of ${r.total} px` : `SAME ${r.width}x${r.height}`);
    return r.differing ? 1 : 0;
  } catch (e) { console.log(`ERROR: ${e.message}`); return 1; }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
