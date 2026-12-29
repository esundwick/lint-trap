import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export', // plain files in ./out, no server
  images: { unoptimized: true },
};
export default config;
