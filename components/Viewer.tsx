'use client';
import { useEffect, useRef, useState } from 'react';
import type { Card } from '@/lib/types';
import { count } from './Polaroid';
import { Stickers } from './Stickers';
import { Words } from './Words';

/** Opens any [data-ts] photo on the page at full size. */
export function Viewer({ cards }: { cards: Card[] }) {
  const pics = cards.filter((c) => c.img);
  const [at, setAt] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const step = (n: number) => setAt((i) => (i + n + pics.length) % pics.length);

  useEffect(() => {
    const open = (e: MouseEvent) => {
      const ts = (e.target as Element).closest<HTMLElement>('[data-ts]')?.dataset.ts;
      const i = ts ? pics.findIndex((c) => c.ts === ts) : -1;
      if (i >= 0) { setAt(i); dlg.current!.showModal(); }
    };
    document.addEventListener('click', open);
    return () => document.removeEventListener('click', open);
  });

  const c = pics[at];
  if (!c) return null;
  return (
    <dialog ref={dlg} aria-label="Post"
      onClick={(e) => e.target === dlg.current && dlg.current.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}>
      <img key={c.ts} src={c.img!.src} width={c.img!.w} height={c.img!.h} alt={c.alt} />
      <span className="cap"><b>{c.by}, {count(c.total)}, {c.date}</b>
        {c.text && <i><Words text={c.text} emoji={c.inline} /></i>}
        <Stickers list={c.stickers} seed={at + 1} /></span>
      {c.say && <span className="scrawl">{c.say}</span>}
      <div className="acts">
        <button onClick={() => step(-1)}>Previous</button><button onClick={() => step(1)}>Next</button>
        {c.permalink && <a href={c.permalink}>Open in Slack</a>}
        {c.link && <a href={c.link.href}>See it on {c.link.site}</a>}
        <button className="x" onClick={() => dlg.current!.close()}>Close</button>
      </div>
    </dialog>
  );
}
