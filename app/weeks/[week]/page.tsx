import type { Metadata } from 'next';
import Link from 'next/link';
import { Board } from '@/components/Board';
import { addDays, longDate, many, range, sum, weeks } from '@/lib/board';
import { data, TOP } from '@/lib/data';

type Props = { params: Promise<{ week: string }> };
const all = weeks(data);

export const dynamicParams = false;
export const generateStaticParams = () => all.map(({ monday }) => ({ week: monday }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: `Week of ${longDate((await params).week, true)}` });

export default async function Week({ params }: Props) {
  const { week } = await params;
  const i = all.findIndex((w) => w.monday === week), { posts } = all[i], older = all[i + 1], newer = all[i - 1];
  return (
    <Board posts={posts}
      note={<>
        <h1>{range(week, addDays(week, 6))}</h1>
        <p>{many(posts.length, 'post')} got a reaction. {many(sum(posts), 'reaction')} total. {posts.length > TOP ? `These are the ${TOP} that did best.` : 'This is all of them.'}</p>
        <p className="links">{older && <Link prefetch={false} href={`/weeks/${older.monday}`}>Week before</Link>}{newer && <Link prefetch={false} href={`/weeks/${newer.monday}`}>Week after</Link>}<Link prefetch={false} href="/weeks">All weeks</Link></p>
      </>}
      end={<p><Link prefetch={false} href="/">Back to this week</Link></p>} />
  );
}
