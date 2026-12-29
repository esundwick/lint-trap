import Link from 'next/link';
import { Board } from '@/components/Board';
import { Pin } from '@/components/Polaroid';
import { Stickers } from '@/components/Stickers';
import { Rows } from '@/components/Whiteboard';
import { addDays, clock, longDate, many, range, records, sum } from '@/lib/board';
import { data, recent, site, sticker, TOP } from '@/lib/data';

const paper = ['#ffe873', '#ffb3a7', '#bfe0f2', '#ffe873'], lean = [-2.2, 1.4, -1, 2];

export default function Home() {
  const today = data.generated.slice(0, 10);
  const shown = Math.min(TOP, recent.length);
  const { authors } = data.standings;
  return (
    <>
      <Board posts={recent}
        note={<>
          <h1>{site.name}</h1>
          <p>The last {data.recentDays} days, {range(addDays(today, -data.recentDays), today)}.</p>
          {recent.length
            ? <p>{many(recent.length, 'post')} got a reaction. {many(sum(recent), 'reaction')} total. {recent.length > TOP ? `These are the ${shown} that did best.` : 'This is all of them.'}</p>
            : <p>Nobody reacted to anything. Go post something.</p>}
          <p><Link prefetch={false} href="/weeks">Past weeks</Link></p>
          {site.aside && <p>{site.aside}</p>}
          <p className="shout">thank god someone brought a camera</p>
        </>}
        end={<p>Counted {longDate(data.generated)}, {clock(data.generated)}.</p>} />
      <div className="wrap">
        <section className="board" aria-labelledby="bh">
          <h2 id="bh">who&rsquo;s been funny</h2>
          <p>Reactions received over the last {data.days} days, {authors.reduce((n, a) => n + a.total, 0).toLocaleString('en-US')} in all. Red marks count posts in this week&rsquo;s top {shown}. <Link prefetch={false} href="/standings">See it emoji by emoji</Link></p>
          <Rows days={data.days} authors={authors.slice(0, 10)} picks={recent.slice(0, TOP).map((p) => p.by)} />
        </section>
        <section className="notes" aria-label={`Emoji records, last ${data.days} days`}>
          {records(data).map((r, i) => (
            <div className="slip" key={r.emoji} style={{ background: paper[i], transform: `rotate(${lean[i]}deg)` }}>
              <Pin style={{ left: 22 }} /><h3>{r.who}</h3><p>{r.line}</p><Stickers list={[sticker(r.emoji)]} seed={i + 2} />
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
