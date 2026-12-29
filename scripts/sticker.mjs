// Cuts an emoji out along its outline and gives it a white die-cut border.
// Photos that fill their whole frame come back as kind 'sq' and get a plain border in CSS.
import sharp from 'sharp';

const PAD = 16, BORDER = 9;

// cells reachable from the top-left corner through cells where open[i] is 1
function flood(open, w, h) {
  const seen = new Uint8Array(w * h);
  if (!open[0]) return seen;
  const stack = [0]; seen[0] = 1;
  while (stack.length) {
    const i = stack.pop(), x = i % w;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w])
      if (j >= 0 && j < w * h && open[j] && !seen[j]) { seen[j] = 1; stack.push(j); }
  }
  return seen;
}
function disc(r) {
  const o = [];
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y < r * r) o.push([x, y]);
  return o;
}
function dilate(m, w, h, r) {
  const out = new Uint8Array(m), d = disc(r);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (!m[i] || (m[i - 1] && m[i + 1] && m[i - w] && m[i + w])) continue; // only edges grow
    for (const [dx, dy] of d) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < w && b < h) out[b * w + a] = 1; }
  }
  return out;
}
const invert = (m) => m.map((v) => 1 - v);
const erode = (m, w, h, r) => invert(dilate(invert(m), w, h, r));

function dropSpecks(m, w, h, min) {
  const out = new Uint8Array(m.length), seen = new Uint8Array(m.length);
  for (let s = 0; s < m.length; s++) {
    if (!m[s] || seen[s]) continue;
    const part = [s]; seen[s] = 1;
    for (let k = 0; k < part.length; k++) {
      const i = part[k], x = i % w;
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w])
        if (j >= 0 && j < m.length && m[j] && !seen[j]) { seen[j] = 1; part.push(j); }
    }
    if (part.length > min) for (const i of part) out[i] = 1;
  }
  return out;
}

export async function cutSticker(src) {
  const base = await sharp(src).ensureAlpha().resize({ height: 200 }).png().toBuffer();
  const { data: px, info: { width: w, height: h } } = await sharp(base)
    .extend({ top: PAD, bottom: PAD, left: PAD, right: PAD, background: '#0000' })
    .raw().toBuffer({ resolveWithObject: true });
  const open = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const a = px[i * 4 + 3] / 255;
    const [r, g, b] = [0, 1, 2].map((c) => px[i * 4 + c] * a + 255 * (1 - a));
    px[i * 4] = r; px[i * 4 + 1] = g; px[i * 4 + 2] = b;
    open[i] = a < 0.1 || (Math.min(r, g, b) > 218 && Math.max(r, g, b) - Math.min(r, g, b) < 14) ? 1 : 0;
  }
  const bg = flood(open, w, h);
  // how much of the picture's own frame is still solid: a photo is solid all the way round
  let solid = 0, ring = 0;
  for (let y = PAD + 2; y < h - PAD - 2; y++) for (let x = PAD + 2; x < w - PAD - 2; x++)
    if (y < PAD + 4 || y >= h - PAD - 4 || x < PAD + 4 || x >= w - PAD - 4) { ring++; solid += 1 - bg[y * w + x]; }
  if (solid / ring > 0.93) return { kind: 'sq', png: await sharp(base).flatten({ background: '#fff' }).resize({ height: 150 }).png().toBuffer() };

  let art = invert(bg);
  art = dropSpecks(dilate(erode(art, w, h, 2), w, h, 2), w, h, 120);
  if (!art.includes(1)) art = invert(bg); // thin line art would vanish otherwise
  let shape = erode(dilate(dilate(art, w, h, BORDER), w, h, 6), w, h, 6);
  shape = invert(flood(invert(shape), w, h)); // fill holes
  const soft = await sharp(Buffer.from(shape.map((v) => v * 255)), { raw: { width: w, height: h, channels: 1 } })
    .blur(1.6).extractChannel(0).raw().toBuffer();
  for (let i = 0; i < w * h; i++) {
    if (bg[i]) px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = 255;
    px[i * 4 + 3] = Math.max(0, Math.min(1, (soft[i] / 255 - 0.35) / 0.3)) * 255;
  }
  const cut = await sharp(px, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
  return { kind: 'cut', png: await sharp(await sharp(cut).trim({ background: '#0000', threshold: 1 }).toBuffer()).resize({ height: 150 }).png().toBuffer() };
}
