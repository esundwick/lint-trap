import type { Emoji } from '@/lib/types';

/** Text from Slack, with :emoji: shown as the picture when there is one. */
export function Words({ text, emoji }: { text: string; emoji: Record<string, Emoji> }) {
  return <>{text.split(/(:[\w+-]+:)/g).map((bit, i) => {
    const e = i % 2 ? emoji[bit.slice(1, -1)] : undefined;
    if (e?.uni) return e.uni;
    if (e?.file) return <img key={i} className="inl" src={`/e/${e.still ?? e.file}`} alt={bit} />;
    return bit;
  })}</>;
}
