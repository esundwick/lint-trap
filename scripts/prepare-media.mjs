// Turns a board's folder (demo/board, or wherever BOARD points) into what the site serves:
//   raw/<image>      -> public/media/<ts>.jpg   shrunk, metadata stripped
//   captures/<ts>.*  -> public/media/<ts>.jpg   screenshots of posts that were only a link
//   emoji/*          -> public/e/*              die-cut stickers
// and writes .generated/media.json and .generated/emoji.json for the pages to read.
// Results are reused until their source changes, so a daily run only does the new ones.
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { cpus, tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';
import { cutSticker } from './sticker.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(ROOT, ...p);
const BOARD = path.resolve(ROOT, process.env.BOARD || 'demo/board'), from = (...p) => path.join(BOARD, ...p);
const json = async (f, fallback) => (existsSync(f) ? JSON.parse(await readFile(f, 'utf8')) : fallback);
const run = promisify(execFile);

if (!existsSync(from('data.json'))) {
  console.error(`${from('data.json')} is missing. Run "npm run draw" for the demo, or point BOARD at a folder that has one.`);
  process.exit(1);
}
const data = await json(from('data.json'));
await Promise.all(['public/media', 'public/e', '.generated'].map((d) => mkdir(at(d), { recursive: true })));

async function each(items, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.max(2, cpus().length) }, async () => {
    while (queue.length) await fn(queue.shift());
  }));
}
const stamp = async (f) => { const s = await stat(f); return `${s.size}:${Math.round(s.mtimeMs)}`; };

// ---- memes ----
const before = await json(at('.generated/media.json'), {});
const media = {};
const captures = Object.fromEntries((existsSync(from('captures')) ? await readdir(from('captures')) : [])
  .filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).map((f) => [f.replace(/\.[^.]+$/, ''), from('captures', f)]));

async function readable(src) {
  try { await sharp(src).metadata().then((m) => { if (m.compression === 'hevc') throw new Error('hevc'); }); return src; } catch {
    // iPhone HEIC photos: macOS can convert them, sharp cannot
    const out = path.join(await mkdtemp(path.join(tmpdir(), 'photo-')), 'photo.jpg');
    await run('sips', ['-s', 'format', 'jpeg', src, '--out', out]);
    return out;
  }
}

let made = 0;
await each(data.posts, async (post) => {
  const src = post.image ? from('raw', post.image) : captures[post.ts];
  if (!src || !existsSync(src)) return;
  const file = `${post.ts}.jpg`;
  const key = await stamp(src);
  if (before[post.ts]?.key === key && existsSync(at('public/media', file))) { media[post.ts] = before[post.ts]; return; }
  try {
    const { data: jpg, info } = await sharp(await readable(src), { limitInputPixels: 2e8 })
      .rotate().flatten({ background: '#fff' })
      .resize({ width: 1000, height: 1600, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true }).toBuffer({ resolveWithObject: true });
    await writeFile(at('public/media', file), jpg);
    // mostly-white screenshots get a weaker light leak, or their text washes out
    const px = await sharp(jpg).greyscale().resize(64, 64, { fit: 'fill' }).raw().toBuffer();
    media[post.ts] = { key, w: info.width, h: info.height, pale: px.filter((v) => v > 225).length / px.length > 0.4 };
    made++;
  } catch (e) {
    console.warn(`  ! ${path.basename(src)}: ${String(e.message).split('\n')[0]}`);
  }
});
for (const f of await readdir(at('public/media'))) if (!media[f.replace(/\.jpg$/, '')]) await rm(at('public/media', f));

// ---- emoji ----
const index = await json(from('emoji/index.json'), {});
const slackNames = {};
for (const [hex, names] of Object.entries(await json(at('node_modules/emojibase-data/en/shortcodes/iamcal.json'), {})))
  for (const n of [names].flat()) slackNames[n] = hex.split('-').map((h) => String.fromCodePoint(parseInt(h, 16))).join('');
const emojiBefore = await json(at('.generated/emoji.json'), {});
const emoji = {};
const inText = data.posts.flatMap((p) => [...p.text.matchAll(/:([\w+-]+):/g)].map((m) => m[1]));
const used = new Set([...data.posts.flatMap((p) => p.reactions.map(([n]) => n)), ...inText]);
await each(used, async (name) => {
  const src = index[name]?.file && from('emoji', index[name].file);
  if (!src || !existsSync(src)) {
    // a text-style character such as the star of David needs FE0F to come out in color
    if (slackNames[name]) emoji[name] = { uni: slackNames[name] + ([...slackNames[name]].length === 1 && slackNames[name] < '\u3000' ? '\uFE0F' : '') };
    return; // otherwise unknown: the page prints its name on a strip of tape
  }
  const key = await stamp(src);
  if (emojiBefore[name]?.key === key && existsSync(at('public/e', emojiBefore[name].file))) { emoji[name] = emojiBefore[name]; return; }
  try {
    const id = `${name.replace(/[^\w-]/g, '_')}-${createHash('sha1').update(name + key).digest('hex').slice(0, 6)}`;
    if (src.endsWith('.gif')) {
      const still = await sharp(src).ensureAlpha().png().toBuffer();
      await writeFile(at('public/e', `${id}-still.png`), still);
      await copyFile(src, at('public/e', `${id}.gif`));
      const clear = !(await sharp(still).stats()).isOpaque;
      emoji[name] = { key, file: `${id}.gif`, still: `${id}-still.png`, kind: clear ? 'edge' : 'sq' };
    } else {
      const s = await cutSticker(src);
      await writeFile(at('public/e', `${id}.png`), s.png);
      emoji[name] = { key, file: `${id}.png`, kind: s.kind };
    }
  } catch (e) {
    console.warn(`  ! emoji ${name}: ${e.message}`);
  }
});
const keep = new Set(Object.values(emoji).flatMap((e) => [e.file, e.still]));
for (const f of await readdir(at('public/e'))) if (!keep.has(f)) await rm(at('public/e', f));

const sorted = (o) => JSON.stringify(Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1))));
await writeFile(at('.generated/media.json'), sorted(media));
await writeFile(at('.generated/emoji.json'), sorted(emoji));
const missing = [...used].filter((n) => !emoji[n]);
console.log(`media: ${Object.keys(media).length} pictures (${made} new), ${Object.keys(emoji).length} emoji, ${missing.length} emoji without a picture`);
