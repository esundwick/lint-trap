// Everything the pages work out from the data. No file access here, so it can be tested on its own.
import type { Data, Post, Reaction } from './types.ts';

const utc = (day: string) => new Date(day + 'T00:00:00Z');
const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Monday of the week a post belongs to. `at` is already local time, so only the date part is used. */
export function weekOf(at: string) {
  const d = utc(at.slice(0, 10));
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return iso(d);
}
export function addDays(day: string, n: number) {
  const d = utc(day);
  d.setUTCDate(d.getUTCDate() + n);
  return iso(d);
}
export const longDate = (day: string, year = false) =>
  utc(day.slice(0, 10)).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', ...(year && { year: 'numeric' }) });
export const range = (from: string, to: string) =>
  from.slice(0, 7) === to.slice(0, 7) ? `${longDate(from)} to ${Number(to.slice(8, 10))}` : `${longDate(from)} to ${longDate(to)}`;
export const clock = (stamp: string) => {
  const [h, m] = stamp.slice(11, 16).split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};
export const many = (n: number, thing: string) => `${n} ${thing}${n === 1 ? '' : 's'}`;
export const sum = (posts: Post[]) => posts.reduce((n, p) => n + p.total, 0);

/** Finished weeks, newest first; the current one is still on the front page. Posts keep their rank order. */
export function weeks(data: Data) {
  const by = new Map<string, Post[]>();
  for (const p of data.posts) by.set(weekOf(p.at), [...(by.get(weekOf(p.at)) ?? []), p]);
  const today = data.generated.slice(0, 10);
  return [...by].filter(([monday]) => addDays(monday, 7) <= today).sort(([a], [b]) => (a < b ? 1 : -1)).map(([monday, posts]) => ({ monday, posts }));
}

/** Notes that can be worked out without reading the picture. A line in notes.json always wins. */
export function autoNote(reactions: Reaction[]) {
  const letters = reactions.map(([n]) => n.match(/^alphabet-\w+-([a-z])$/)?.[1]).filter(Boolean).join('');
  if (letters.length > 2) return `the reactions spell ${letters.toUpperCase()}`;
  if (reactions.length === 1 && reactions[0][1] >= 6) return 'unanimous';
  return '';
}

export const spoken = (emoji: string) => emoji.replace(/[_-]+/g, ' ').trim();

/** One sticky note per person: the emoji they own the biggest share of. The two everyone uses are left out. */
export function records(data: Data, count = 4) {
  const taken = new Set<string>();
  return data.standings.emoji.slice(2)
    .filter((e) => e.total >= 8)
    .map((e) => ({ emoji: e.name, total: e.total, who: e.authors[0][0], n: e.authors[0][1], tied: e.authors[1]?.[1] === e.authors[0][1] }))
    .filter((r) => !r.tied)
    .sort((a, b) => b.n / b.total - a.n / a.total || b.total - a.total)
    .filter((r) => !taken.has(r.who) && taken.add(r.who))
    .slice(0, count)
    .map((r) => ({
      ...r,
      line: r.n === r.total ? `Got every "${spoken(r.emoji)}" there is, all ${r.total}.` : `Got ${r.n} of the ${r.total} "${spoken(r.emoji)}" reactions.`,
    }));
}

const SITES: Record<string, string> = {
  'x.com': 'X', 'twitter.com': 'X', 'bsky.app': 'Bluesky', 'instagram.com': 'Instagram', 'youtube.com': 'YouTube',
  'youtu.be': 'YouTube', 'reddit.com': 'Reddit', 'facebook.com': 'Facebook', 'cdn.discordapp.com': 'Discord', 'tiktok.com': 'TikTok',
};
export function linkOf(post: Post) {
  const href = post.links.find((l) => /^https?:\/\//.test(l) && URL.canParse(l));
  if (!href) return null;
  const host = new URL(href).hostname.replace(/^(www|m|mobile)\./, '');
  return { href, site: SITES[host] ?? host };
}
