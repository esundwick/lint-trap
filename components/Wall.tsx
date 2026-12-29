'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/** Three columns of uneven photos. Each takes as many 4px rows as it is tall, so reading order stays rank order. */
export function Wall({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const wall = ref.current!;
    const fit = () => {
      wall.classList.add('fitted');
      for (const cell of wall.children as HTMLCollectionOf<HTMLElement>)
        cell.style.gridRowEnd = `span ${Math.ceil(((cell.firstElementChild as HTMLElement).offsetHeight + 22) / 4)}`;
    };
    const sizer = new ResizeObserver(fit);
    for (const cell of wall.children) sizer.observe(cell.firstElementChild!);
    document.fonts.ready.then(fit);
    fit();
    return () => sizer.disconnect();
  }, []);
  return <main className="wall" ref={ref}>{children}</main>;
}
