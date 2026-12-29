import type { Metadata } from 'next';
import Link from 'next/link';
import { Tape } from '@/components/Board';
import { lay, Pin } from '@/components/Polaroid';
import { Wall } from '@/components/Wall';
import { addDays, many, range, sum, weeks } from '@/lib/board';
import { card, data } from '@/lib/data';

export const metadata: Metadata = { title: 'Past weeks' };

export default function Weeks() {
  const all = weeks(data);
  return (
    <div className="flash"><div className="wrap">
      <header className="solo"><div className="note"><Tape />
        <h1>past weeks</h1>
        <p>{all.length} weeks of evidence, each with its best photo.</p>
        <p><Link prefetch={false} href="/">Back to this week</Link></p>
      </div></header>
      <Wall>
        {all.map(({ monday, posts }, i) => {
          const pics = posts.map(card);
          const c = pics.find((p) => p.img) ?? pics[0];
          return (
            <div className="cell" key={monday}>
              <Link prefetch={false} className="pic" href={`/weeks/${monday}`} style={lay(i, c.img?.pale)}>
                <Pin i={i} />
                {c.img && <span className="film"><img src={c.img.src} width={c.img.w} height={c.img.h} alt="" loading={i > 5 ? 'lazy' : undefined} /></span>}
                <span className="cap"><b>{range(monday, addDays(monday, 6))}</b><i>{many(posts.length, 'post')}, {many(sum(posts), 'reaction')}</i></span>
                <span className="scrawl">{c.by}, x{c.total}</span>
              </Link>
            </div>
          );
        })}
      </Wall>
    </div></div>
  );
}
