// Generates crisp anti-aliased 16, 48, and 128px PNG icons for the unified Side Window for AI extension.
// Combines the highlighted-line + speech-bubble motif with ChatGPT/Claude/Gemini tri-color stripes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}
function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    raw[y * (1 + width * 4)] = 0;
    rgba.copy(raw, y * (1 + width * 4) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
function sdRoundRect(px, py, cx, cy, hw, hh, r) {
  const qx = Math.abs(px - cx) - (hw - r);
  const qy = Math.abs(py - cy) - (hh - r);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}
function sdTriangle(px, py, ax, ay, bx, by, cx, cy) {
  const e0x = bx - ax, e0y = by - ay, v0x = px - ax, v0y = py - ay;
  const e1x = cx - bx, e1y = cy - by, v1x = px - bx, v1y = py - by;
  const e2x = ax - cx, e2y = ay - cy, v2x = px - cx, v2y = py - cy;
  const t0 = Math.max(0, Math.min(1, (v0x * e0x + v0y * e0y) / (e0x * e0x + e0y * e0y)));
  const t1 = Math.max(0, Math.min(1, (v1x * e1x + v1y * e1y) / (e1x * e1x + e1y * e1y)));
  const t2 = Math.max(0, Math.min(1, (v2x * e2x + v2y * e2y) / (e2x * e2x + e2y * e2y)));
  const d0 = (v0x - e0x * t0) ** 2 + (v0y - e0y * t0) ** 2;
  const d1 = (v1x - e1x * t1) ** 2 + (v1y - e1y * t1) ** 2;
  const d2 = (v2x - e2x * t2) ** 2 + (v2y - e2y * t2) ** 2;
  const s = Math.sign(e0x * e2y - e0y * e2x);
  const inside = Math.min(
    s * (v0x * e0y - v0y * e0x),
    s * (v1x * e1y - v1y * e1x),
    s * (v2x * e2y - v2y * e2x),
  );
  return Math.sqrt(Math.min(d0, d1, d2)) * (inside >= 0 ? -1 : 1);
}
function hex(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function lerp(a, b, t) {
  const u = Math.max(0, Math.min(1, t));
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
}
function renderIcon(size) {
  const bg1 = hex('#18181b');
  const bg2 = hex('#0f172a');
  const gpt = hex('#10a37f');
  const claude = hex('#d97757');
  const gemini = hex('#5b82f8');
  const rgba = Buffer.alloc(size * size * 4);
  const samples = 4;
  const scale = 96 / size;

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let accR = 0, accG = 0, accB = 0, accA = 0;
      for (let sy = 0; sy < samples; sy++) {
        for (let sx = 0; sx < samples; sx++) {
          const x = (px + (sx + 0.5) / samples) * scale;
          const y = (py + (sy + 0.5) / samples) * scale;
          let col = [0, 0, 0, 0];
          if (sdRoundRect(x, y, 48, 48, 48, 48, 22) <= 0) {
            const bg = lerp(bg1, bg2, (x + y) / 192);
            col = [bg[0], bg[1], bg[2], 1];
            // Tri-color highlighted line at top (emerald -> terracotta -> blue-violet)
            if (sdRoundRect(x, y, 42, 21, 30, 7, 7) <= 0) {
              if (x < 32) col = [...gpt, 1];
              else if (x < 52) col = [...claude, 1];
              else col = [...gemini, 1];
            }
            // White speech bubble
            const body = sdRoundRect(x, y, 53, 58, 31, 20, 12);
            const tail = sdTriangle(x, y, 40, 74, 56, 74, 40, 90);
            if (Math.min(body, tail) <= 0) {
              col = [255, 255, 255, 1];
              // Subtle 3 colored dots inside bubble
              if (Math.hypot(x - 39, y - 58) <= 5.2) col = [...gpt, 1];
              else if (Math.hypot(x - 53, y - 58) <= 5.2) col = [...claude, 1];
              else if (Math.hypot(x - 67, y - 58) <= 5.2) col = [...gemini, 1];
            }
          }
          accR += col[0] * col[3];
          accG += col[1] * col[3];
          accB += col[2] * col[3];
          accA += col[3];
        }
      }
      const idx = (py * size + px) * 4;
      const a = accA / (samples * samples);
      if (a > 0) {
        rgba[idx] = Math.round(Math.min(255, accR / accA));
        rgba[idx + 1] = Math.round(Math.min(255, accG / accA));
        rgba[idx + 2] = Math.round(Math.min(255, accB / accA));
        rgba[idx + 3] = Math.round(Math.min(255, a * 255));
      }
    }
  }
  return encodePNG(size, size, rgba);
}

mkdirSync('public/icons', { recursive: true });
for (const size of [16, 48, 128]) {
  writeFileSync(`public/icons/${size}.png`, renderIcon(size));
}
console.log('Generated unified Side Window AI icons');
