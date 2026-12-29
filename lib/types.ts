export type Reaction = [name: string, count: number];

/** data.json: the posts that got a reaction, best first, and who got what. README.md goes through it. */
export type Post = {
  ts: string; by: string; at: string; text: string; links: string[];
  permalink: string | null; image: string | null; total: number; reactions: Reaction[];
};
export type Data = {
  channel: string; generated: string; recentDays: number; days: number; recent: string[];
  standings: {
    authors: { name: string; total: number; emoji: Record<string, number> }[];
    emoji: { name: string; total: number; authors: Reaction[]; top: [ts: string, count: number][] }[];
  };
  posts: Post[];
};

/** site.json: the name, an optional line on the front note, Umami if you use it, and whether search engines are welcome */
export type Site = { name: string; aside: string; umami: { id: string; host: string } | null; listed: boolean };

/** .generated/*.json, written by scripts/prepare-media.mjs */
export type Emoji = { file?: string; still?: string; kind?: 'cut' | 'edge' | 'sq'; uni?: string };
export type Media = { w: number; h: number; pale: boolean };

/** notes.json: what's scrawled on a photo, by the post's ts */
export type Note = string | { say?: string; alt?: string };

export type Sticker = Emoji & { name: string; count: number };
/** a post with everything a card needs already looked up */
export type Card = {
  ts: string; by: string; total: number; date: string; text: string; say: string; alt: string;
  permalink: string | null; link: { href: string; site: string } | null;
  img: (Media & { src: string }) | null; stickers: Sticker[];
  /** the emoji written inside the text */
  inline: Record<string, Emoji>;
};
