import type { CSSProperties } from 'react';
import type { Sticker } from '@/lib/types';

const lean = [-9, 6, -3, 11, -6, 3, 8, -12], bump = [0, 3, -2, 2, -3];
const say = (n: string) => n.replace(/[_-]+/g, ' ');

function Pic({ s, k }: { s: Sticker; k: number }) {
  const style = { '--t': `${lean[k % 8]}deg`, '--u': `${bump[k % 5]}px` } as CSSProperties;
  if (s.uni) return <span className="uni edge" title={`:${s.name}:`} style={style}>{s.uni}</span>;
  // no picture for this one: its name on a strip of tape
  if (!s.file) return <span className="strip" title={`:${s.name}:`} style={style}>{say(s.name)}</span>;
  const img = <img className={s.kind} src={`/e/${s.file}`} alt="" title={`:${s.name}:`} style={style} />;
  // people who ask for less motion get the first frame
  return s.still ? <picture><source media="(prefers-reduced-motion: reduce)" srcSet={`/e/${s.still}`} />{img}</picture> : img;
}

/** One sticker per emoji, with a marker count beside it when it was used more than once. */
export function Stickers({ list, seed = 0 }: { list: Sticker[]; seed?: number }) {
  const letter = (s: Sticker) => s.count === 1 && s.name.startsWith('alphabet-');
  const word = list.filter(letter);
  const at = (s: Sticker) => seed * 7 + list.indexOf(s);
  return (
    <span className="stk" role="img" aria-label={list.map((s) => say(s.name) + (s.count > 1 ? ` x${s.count}` : '')).join(', ')}>
      {list.filter((s) => !letter(s)).map((s) => s.count > 1
        ? <span className="gr" key={s.name}><Pic s={s} k={at(s)} /><b>x{s.count}</b></span>
        : <Pic key={s.name} s={s} k={at(s)} />)}
      {/* spelled-out words stay on one line */}
      {word.length > 0 && <span className="word">{word.map((s) => <Pic key={s.name} s={s} k={at(s)} />)}</span>}
    </span>
  );
}
