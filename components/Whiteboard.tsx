import type { CSSProperties } from 'react';

const scribble = (k: number) => {
  let d = 'M0 14';
  for (let i = 1; i <= k; i++) d += ` L${(i / k * 100).toFixed(1)} ${i % 2 ? 4 + i % 3 : 21 - i % 4}`;
  return d;
};
const five = (n: number) => {
  let d = '';
  for (let i = 0; i < Math.min(4, n); i++) d += `M${4 + i * 7 + i % 2} 3L${3 + i * 7} 27`;
  return n === 5 ? d + 'M0 21L30 8' : d;
};
export const Scribble = ({ share }: { share: number }) => (
  <svg viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><path d={scribble(Math.max(2, Math.round(share * 64)))} /></svg>
);
const Tally = ({ n }: { n: number }) => (
  <span className="tally" role="img" aria-label={`${n} in this top 25`}>
    {Array.from({ length: Math.ceil(n / 5) }, (_, g) => <svg key={g} viewBox="0 0 32 30" aria-hidden="true"><path d={five(Math.min(5, n - g * 5))} /></svg>)}
  </span>
);

export function Rows({ authors, picks, days }: { authors: { name: string; total: number }[]; picks: string[]; days: number }) {
  return (
    <div>
      <div className="row h"><span>Name</span><span>Reactions, {days} days</span><span>This week</span></div>
      {authors.map((a) => (
        <div className="row" key={a.name}>
          <span>{a.name}</span>
          <span className="bar" style={{ '--w': a.total / authors[0].total } as CSSProperties}><Scribble share={a.total / authors[0].total} />{a.total}</span>
          <Tally n={picks.filter((p) => p === a.name).length} />
        </div>
      ))}
    </div>
  );
}
