// Screenshots X and Bluesky posts that were shared as a bare link, using the Chrome already on this computer.
// No sign-in and no LLM. A post that can't be captured stays an undeveloped photo; it is tried three times, then left alone.
// To add or replace one by hand, save an image as captures/<ts>.png in the board's folder.
import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';

const PER_RUN = 12;
const AT_ONCE = 3;
/** Where to look and what to photograph, or null for a link that isn't an X or Bluesky post */
function target(href) {
  const url = new URL(href), host = url.hostname.replace(/^(www|mobile)\./, '');
  // X answers 403 to a headless browser on the post's own page. Its public embed page is meant for other sites to show.
  const id = url.pathname.match(/\/status\/(\d+)/)?.[1];
  if ((host === 'x.com' || host === 'twitter.com') && id)
    return { open: `https://platform.twitter.com/embed/Tweet.html?id=${id}&theme=light&dnt=true&conversation=none`, find: 'article' };
  // name the author, or a reply would be photographed as the post it answers
  const who = url.pathname.match(/^\/profile\/([\w.:-]+)\/post\//)?.[1];
  if (host === 'bsky.app' && who)
    return { open: href, find: who.startsWith('did:') ? '[data-testid^="postThreadItem-by-"]' : `[data-testid="postThreadItem-by-${who}"]` };
  return null;
}
const BOARD = path.resolve(import.meta.dirname, '..', process.env.BOARD || 'demo/board'), dir = path.join(BOARD, 'captures'), triesFile = path.join(dir, 'tries.json');
await mkdir(dir, { recursive: true });
const { posts } = JSON.parse(await readFile(path.join(BOARD, 'data.json'), 'utf8'));
const tries = existsSync(triesFile) ? JSON.parse(await readFile(triesFile, 'utf8')) : {};
const have = new Set((await readdir(dir)).map((f) => f.replace(/\.[^.]+$/, '')));

const todo = posts.filter((p) => !p.image && !have.has(p.ts) && (tries[p.ts] ?? 0) < 3)
  .flatMap((p) => p.links.filter((l) => URL.canParse(l)).slice(0, 1).map((href) => ({ ts: p.ts, href, ...target(href) })))
  .filter((p) => p.find)
  .sort((a, b) => b.ts - a.ts).slice(0, PER_RUN);
if (!todo.length) { console.log('captures: nothing new'); process.exit(0); }

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
let got = 0;
try {
  const queue = [...todo];
  await Promise.all(Array.from({ length: AT_ONCE }, async () => {
    while (queue.length) {
      const { ts, href, open, find } = queue.shift();
      // a tab each: a failed page would otherwise interrupt the next one
      // taller than any post, or Bluesky's header and sign-in bar land on top of it
      const page = await browser.newPage({ viewport: { width: 600, height: 4000 }, deviceScaleFactor: 2, colorScheme: 'light' });
      try {
        await page.goto(open, { waitUntil: 'domcontentloaded', timeout: 20_000 });
        const post = page.locator(find).first();
        await post.waitFor({ timeout: 15_000 });
        // sign-in bars and cookie notices sit on top of the post
        await page.addStyleTag({ content: '#layers, [data-testid="BottomBar"], [role="dialog"] { display: none !important }' });
        await page.waitForTimeout(4000); // avatars and pictures arrive late
        await post.screenshot({ path: path.join(dir, `${ts}.png`), animations: 'disabled' });
        got++;
      } catch (e) {
        if (/net::ERR_(INTERNET|NAME|TUNNEL|PROXY|NETWORK)/.test(e.message)) { console.warn('  ! no connection, trying again next run'); queue.length = 0; continue; }
        tries[ts] = (tries[ts] ?? 0) + 1;
        console.warn(`  ! ${href}: ${String(e.message).split('\n')[0]}`);
      } finally {
        await page.close();
      }
    }
  }));
} finally {
  await browser.close();
  await writeFile(triesFile, JSON.stringify(tries, null, 2));
}
console.log(`captures: ${got} of ${todo.length}`);
