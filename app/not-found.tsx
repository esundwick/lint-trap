import Link from 'next/link';

export default function NotFound() {
  return <div className="wrap"><header className="solo"><div className="note"><span className="tape" /><h1>nothing pinned here</h1><p><Link prefetch={false} href="/">Back to this week</Link></p></div></header></div>;
}
