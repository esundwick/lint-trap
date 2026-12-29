import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Stickers } from '@/components/Stickers';
import { Viewer } from '@/components/Viewer';
import { Scribble } from '@/components/Whiteboard';
import { spoken } from '@/lib/board';
import { card, data, post, sticker } from '@/lib/data';

export const metadata: Metadata = { title: 'Emoji by emoji' };
const COLS = 12, SECTIONS = 15;

export default function Standings() {
  const { authors, emoji } = data.standings;
  const cols = emoji.slice(0, COLS), sections = emoji.slice(0, SECTIONS), rest = emoji.length - sections.length;
  const cards = [...new Set(sections.flatMap((e) => e.top.map(([ts]) => ts)))].map((ts) => card(post(ts)));
  return (
    <div className="wrap">
      <main className="board">
        <h1>emoji by emoji</h1>
        <p>Who got what over the last {data.days} days. <Link prefetch={false} href="/">Back to this week</Link></p>
        <div className="scroll" tabIndex={0} role="region" aria-label="Reactions by person and emoji">
          <table>
            <thead><tr><th scope="col">Name</th><th scope="col">All</th>{cols.map((e) => <th scope="col" key={e.name}><Stickers list={[sticker(e.name)]} /></th>)}</tr></thead>
            <tbody>{authors.map((a) => (
              <tr key={a.name}><th scope="row">{a.name}</th><td className="all">{a.total}</td>
                {cols.map((e) => <td key={e.name} className={a.emoji[e.name] === e.authors[0][1] ? 'best' : undefined}>{a.emoji[e.name] ?? ''}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
        <p>Red is whoever got the most of that one.</p>
      </main>

      <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {sections.map((e, i) => (
          <section className="tile" key={e.name} style={{ transform: `rotate(${[-.8, .6, -.3, .9, -.6][i % 5]}deg)` }}>
            <div className="flex items-center gap-4"><Stickers list={[sticker(e.name)]} seed={i} /><h2>{spoken(e.name)}</h2></div>
            <ol>{e.authors.slice(0, 5).map(([who, n]) => (
              <li key={who}><span>{who}</span><span className="bar" style={{ '--w': n / e.authors[0][1] } as CSSProperties}><Scribble share={n / e.authors[0][1]} />{n}</span></li>
            ))}</ol>
            <div className="flex items-start gap-3">
              {e.top.map(([ts, n]) => {
                const c = card(post(ts));
                const under = <span className="mini-cap">{c.by} x{n}</span>;
                return c.img
                  ? <button className="mini" data-ts={ts} key={ts}><img src={c.img.src} alt={c.alt} loading="lazy" />{under}</button>
                  : <a className="mini" href={c.permalink ?? c.link?.href} key={ts}><span className="words">{c.text || (c.link ? `A link to ${c.link.site}` : 'A post')}</span>{under}</a>;
              })}
            </div>
          </section>
        ))}
      </div>
      {rest > 0 && <p className="mb-16">{rest} rarer emoji aren&rsquo;t shown.</p>}
      <Viewer cards={cards} />
    </div>
  );
}
