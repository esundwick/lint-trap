import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/special-elite/400.css';
import '@fontsource/caveat-brush/400.css';
import './globals.css';
import { site } from '@/lib/data';

export const metadata: Metadata = {
  title: { default: site.name, template: `%s, ${site.name}` },
  robots: { index: site.listed, follow: site.listed },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* data-domains keeps local previews out of the count */}
        {site.umami && <script defer src="https://cloud.umami.is/script.js" data-website-id={site.umami.id} data-domains={site.umami.host} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
