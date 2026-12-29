import type { ReactNode } from 'react';
import { card, TOP } from '@/lib/data';
import type { Post } from '@/lib/types';
import { Polaroid } from './Polaroid';
import { Viewer } from './Viewer';
import { Wall } from './Wall';

export const Tape = () => <span className="tape" />;

/** The pinboard: a typed note, the winner next to it, then the rest of the top 25. */
export function Board({ posts, note, end }: { posts: Post[]; note: ReactNode; end: ReactNode }) {
  const [first, ...rest] = posts.slice(0, TOP).map(card);
  const left = posts.length - TOP;
  return (
    <>
      <div className="flash"><div className="wrap">
        <header>
          <div className="note"><Tape />{note}</div>
          {first && <Polaroid c={first} i={0} big />}
        </header>
        <Wall>
          {rest.map((c, i) => <div className="cell" key={c.ts}><Polaroid c={c} i={i + 1} /></div>)}
          <div className="cell last"><div className="note"><Tape />
            {left > 0 && <p>Another {left} posts got {posts[TOP].total === 1 ? 'one reaction' : `${posts[TOP].total} reactions or fewer`}. They&rsquo;re still in Slack if you want to go look.</p>}
            {end}
          </div></div>
        </Wall>
      </div></div>
      <Viewer cards={first ? [first, ...rest] : []} />
    </>
  );
}
