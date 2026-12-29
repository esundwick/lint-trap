import type { CSSProperties } from 'react';
import type { Card } from '@/lib/types';
import { Stickers } from './Stickers';
import { Words } from './Words';

const tilt = [-2.1, 1.5, -.8, 2.3, -1.4, .9, -2.6, 1.8, -.5, 1.2], shift = [0, 13, -12, 9, -15, 6, -8];
const leakX = [88, 8, 70, 20, 95], leakY = [8, 14, 92, 85, 45];

export const lay = (i: number, pale = false) => ({
  '--r': `${tilt[i % 10]}deg`, '--x': `${shift[i % 7]}px`, '--lx': `${leakX[i % 5]}%`, '--ly': `${leakY[i % 5]}%`,
  '--d': `${Math.min(i, 8) * .12}s`, '--lo': pale ? .3 : 1,
}) as CSSProperties;

export const Pin = ({ i = 0, style }: { i?: number; style?: CSSProperties }) => <span className={`pin${i % 3 === 1 ? ' b' : ''}`} style={style} />;
export const count = (n: number) => `${n} reaction${n === 1 ? '' : 's'}`;

/** A post on the board: a photo that opens, an undeveloped photo for a bare link, or a typed card for plain words. */
export function Polaroid({ c, i, big = false }: { c: Card; i: number; big?: boolean }) {
  const caption = (
    <>
      <span className="cap"><b>{c.by}, {count(c.total)}</b><Stickers list={c.stickers} seed={i + 1} /></span>
      {/* the space for a note stays even when there isn't one */}
      <span className="scrawl">{c.say}</span>
    </>
  );
  const cls = `pic${big ? ' big' : ''}`;
  if (c.img) return (
    <button className={cls} data-ts={c.ts} style={lay(i, c.img.pale)}>
      <Pin i={i} />
      <span className="film"><img src={c.img.src} width={c.img.w} height={c.img.h} alt={c.alt} loading={i > 5 ? 'lazy' : undefined} /></span>
      {caption}
    </button>
  );
  if (c.link) return (
    <div className={`${cls} blank`} style={lay(i)}>
      <Pin i={i} />
      <span className="film"><span className="undev">
        {c.text && <q><Words text={c.text} emoji={c.inline} /></q>}
        <a href={c.link.href}>This one was a link, so it didn&rsquo;t develop. See it on {c.link.site}.</a>
      </span></span>
      {caption}
    </div>
  );
  return (
    <div className={`${cls} typed`} style={lay(i)}>
      <Pin i={i} />
      <p className={c.text.length > 180 ? 'long' : undefined}>{c.text ? <Words text={c.text} emoji={c.inline} /> : 'Something that isn\u2019t a picture.'}</p>
      {c.permalink && <a href={c.permalink}>Open in Slack</a>}
      {caption}
    </div>
  );
}
