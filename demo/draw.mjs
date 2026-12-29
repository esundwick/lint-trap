// Draws the made-up board in demo/board: invented people, drawn pictures, made-up reactions.
//   npm run draw      after changing posts.mjs, art.mjs or critters.mjs. It needs Chrome; CHROME_PATH picks another Chromium.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { CSS } from './art.mjs';
import { critters } from './critters.mjs';
import { CHANNEL, NOW, posts as written, TILES } from './posts.mjs';

const ROOT = path.resolve(import.meta.dirname, '..'), OUT = path.join(ROOT, 'demo/board'), to = (...p) => path.join(OUT, ...p);
rmSync(OUT, { recursive: true, force: true });
for (const d of ['raw', 'emoji']) mkdirSync(to(d), { recursive: true });

// ---- posts ----
const DAY = 86_400_000, stamp = (s) => Date.parse(s.replace(' ', 'T') + 'Z');
const reactions = (r) => r.split(', ').flatMap((bit) => {
  const [, name, n] = bit.match(/^(\S+) (\d+)$/) ?? [];
  return name ? [[name, Number(n)]] : [...bit.toLowerCase()].map((c) => [`alphabet-tile-${c}`, 1]);
});
const notes = {};
const posts = written.map((p, i) => {
  const at = `2026-${p.at}:${String((i * 17) % 60).padStart(2, '0')}`, ts = `${stamp(at) / 1000}.${String(100000 + i * 7919).slice(0, 6)}`;
  const list = reactions(p.r);
  if (p.say || p.pic) notes[ts] = { ...(p.say && { say: p.say }), ...(p.pic && { alt: p.pic.alt }) };
  return { ts, by: p.by, at, text: p.text ?? '', links: p.links ?? [], permalink: null, image: p.pic ? `${ts}.png` : null, total: list.reduce((n, [, c]) => n + c, 0), reactions: list };
}).sort((a, b) => b.total - a.total || a.ts - b.ts);

// ---- standings, counted from those posts ----
const add = (o, k, n) => { o[k] = (o[k] ?? 0) + n; };
const people = {}, kinds = {};
for (const p of posts) for (const [name, n] of p.reactions) {
  add(people[p.by] ??= {}, name, n);
  const k = kinds[name] ??= { by: {}, top: [] };
  add(k.by, p.by, n); k.top.push([p.ts, n]);
}
const total = (o) => Object.values(o).reduce((a, b) => a + b, 0), most = (a, b) => b[1] - a[1];
const recent = posts.filter((p) => stamp(NOW) - stamp(p.at) <= 7 * DAY).map((p) => p.ts);
writeFileSync(to('data.json'), JSON.stringify({
  channel: CHANNEL, generated: NOW, recentDays: 7, days: 180, recent, posts,
  standings: {
    authors: Object.entries(people).map(([name, emoji]) => ({ name, total: total(emoji), emoji })).sort((a, b) => b.total - a.total),
    emoji: Object.entries(kinds).map(([name, k]) => ({ name, total: total(k.by), authors: Object.entries(k.by).sort(most), top: k.top.sort(most).slice(0, 3) })).sort((a, b) => b.total - a.total),
  },
}, null, 1) + '\n');
writeFileSync(to('notes.json'), JSON.stringify(notes, null, 2) + '\n');
writeFileSync(to('site.json'), JSON.stringify({ name: CHANNEL, aside: 'This is a demo. The people, the posts and the reactions are all made up.', umami: { id: '11b656dd-34fe-420e-8b83-1c9761fa655b', host: 'lint-trap.evansundwick.com' }, listed: true }, null, 2) + '\n');

// ---- pictures and emoji ----
const font = (family, pkg, weight) => `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(path.join(ROOT, `node_modules/@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2`)).toString('base64')})}`;
const css = CSS([font('Inter', 'inter', 400), font('Inter', 'inter', 700), font('Anton', 'anton', 400), font('Playfair Display', 'playfair-display', 400), font('Playfair Display', 'playfair-display', 700)].join(''));
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const idle = await Promise.all(Array.from({ length: 4 }, () => browser.newPage({ viewport: { width: 600, height: 400 }, deviceScaleFactor: 2 })));
const each = (items, fn) => { const queue = [...items]; return Promise.all(idle.map(async (page) => { while (queue.length) await fn(queue.shift(), page); })); };
const shoot = async (page, html, file, clear) => {
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style><body style="${clear ? 'width:200px;background:none' : ''}">${html}`);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('body').screenshot({ path: file, omitBackground: clear });
};
const box = (art) => `<svg viewBox="0 0 200 200" width="200" height="200" style="display:block">${art}</svg>`;
const byAt = new Map(posts.map((p) => [p.at.slice(5, 16), p]));
await each(written.filter((w) => w.pic), (w, page) => shoot(page, w.pic.html, to('raw', byAt.get(w.at).image)));

const index = {};
await each(Object.keys(kinds), async (name, page) => {
  const letter = name.match(/^alphabet-tile-(.)$/)?.[1];
  const art = letter ? critters.letter(letter.toUpperCase(), TILES[letter.charCodeAt(0) % TILES.length]) : typeof critters[name] === 'string' ? critters[name] : null;
  if (art) { index[name] = { file: `${name}.png` }; await shoot(page, box(art), to('emoji', `${name}.png`), true); }
});
// the one that moves
const frames = [];
for (let f = 0; f < 4; f++) {
  const file = to('emoji', `frame-${f}.png`);
  await shoot(idle[0], box(critters.snail(f % 2 ? 2 : f, ['#c9728f', '#f0913a', '#7cc254', '#4b8fd6'][f])), file, true);
  frames.push(await sharp(file).resize(128).png().toBuffer());
  rmSync(file);
}
await sharp(frames, { join: { animated: true } }).gif({ delay: 170, loop: 0 }).toFile(to('emoji/snail-party.gif'));
index['snail-party'] = { file: 'snail-party.gif' };
writeFileSync(to('emoji/index.json'), JSON.stringify(index));
await browser.close();
console.log(`drew ${written.filter((w) => w.pic).length} pictures and ${Object.keys(index).length} emoji for ${posts.length} posts`);
