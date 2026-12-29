import { readFileSync } from 'node:fs';
import path from 'node:path';
import { autoNote, linkOf, longDate } from './board.ts';
import type { Card, Data, Emoji, Media, Note, Post, Site, Sticker } from './types.ts';

const read = (f: string) => JSON.parse(readFileSync(path.join(process.cwd(), f), 'utf8'));
/** The folder with the posts, pictures and notes: the made-up ones unless BOARD says otherwise */
const board = (f: string) => JSON.parse(readFileSync(path.resolve(process.env.BOARD || 'demo/board', f), 'utf8'));
export const data: Data = board('data.json');
const media: Record<string, Media> = read('.generated/media.json');
const emoji: Record<string, Emoji> = read('.generated/emoji.json');
const notes: Record<string, Note> = board('notes.json');
export const site: Site = board('site.json');

export const TOP = 25;
const byTs = new Map(data.posts.map((p) => [p.ts, p]));
export const post = (ts: string) => byTs.get(ts)!;
export const recent = data.recent.map(post);

export function sticker(name: string, count = 1): Sticker {
  const { file, still, kind, uni } = emoji[name] ?? {};
  return { name, count, file, still, kind, uni };
}

export function card(p: Post): Card {
  const note = notes[p.ts];
  const { say = autoNote(p.reactions), alt } = typeof note === 'string' ? { say: note } as { say: string; alt?: string } : (note ?? {});
  const m = media[p.ts];
  return {
    ts: p.ts, by: p.by, total: p.total, date: longDate(p.at), text: p.text, say, permalink: p.permalink, link: linkOf(p),
    alt: alt ?? (p.text ? `Picture ${p.by} posted with: ${p.text}` : `Picture ${p.by} posted on ${longDate(p.at)}`),
    img: m ? { src: `/media/${p.ts}.jpg`, w: m.w, h: m.h, pale: m.pale } : null,
    stickers: p.reactions.map(([n, c]) => sticker(n, c)),
    inline: Object.fromEntries([...p.text.matchAll(/:([\w+-]+):/g)].filter(([, n]) => emoji[n]).map(([, n]) => [n, sticker(n)])),
  };
}
