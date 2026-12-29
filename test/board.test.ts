import assert from 'node:assert/strict';
import test from 'node:test';
import { addDays, autoNote, clock, linkOf, range, records, weekOf, weeks } from '../lib/board.ts';

const post = (o = {}) => ({ ts: '1', by: 'a', at: '2026-12-23 22:56:19', text: '', links: [], permalink: null, image: null, total: 1, reactions: [], ...o }) as any;

test('weeks run Monday to Sunday, across years', () => {
  assert.equal(weekOf('2026-12-21 00:00:00'), '2026-12-21');
  assert.equal(weekOf('2026-12-27 23:59:59'), '2026-12-21');
  assert.equal(weekOf('2027-01-01 12:00:00'), '2026-12-28');
  assert.equal(addDays('2026-12-28', 6), '2027-01-03');
  const data = { generated: '2027-01-04 08:00:00', posts: [post({ at: '2026-12-22 01:00:00' }), post({ at: '2026-12-29 01:00:00' })] } as any;
  assert.deepEqual(weeks(data).map((w) => w.monday), ['2026-12-28', '2026-12-21']);
  assert.deepEqual(weeks({ ...data, generated: '2027-01-03 08:00:00' }).map((w) => w.monday), ['2026-12-21']);
});
test('dates read naturally', () => {
  assert.equal(range('2026-12-21', '2026-12-28'), 'December 21 to 28');
  assert.equal(range('2026-11-30', '2026-12-06'), 'November 30 to December 6');
  assert.equal(clock('2026-12-28 08:00:03'), '8:00 am');
  assert.equal(clock('2026-12-28 00:05:00'), '12:05 am');
});
test('notes that need no reading', () => {
  assert.equal(autoNote([['wheeze', 3], ...[...'honk'].map((l) => [`alphabet-tile-${l}`, 1] as [string, number])]), 'the reactions spell HONK');
  assert.equal(autoNote([['wheeze', 6]]), 'unanimous');
  assert.equal(autoNote([['wheeze', 5]]), '');
  assert.equal(autoNote([['wheeze', 6], ['loaf', 1]]), '');
});
test('one record per person, no ties, not the two everyone uses', () => {
  const e = (name: string, total: number, ...authors: [string, number][]) => ({ name, total, authors, top: [] });
  const r = records({ standings: { authors: [], emoji: [e('wheeze', 90, ['a', 90]), e('honk', 50, ['a', 50]), e('burnt-toast', 9, ['b', 9]), e('wut', 10, ['b', 9], ['c', 1]), e('tie', 8, ['c', 4], ['d', 4]), e('oo', 11, ['c', 5], ['d', 4]), e('few', 7, ['d', 7])] } } as any);
  assert.deepEqual(r.map((x) => [x.who, x.emoji]), [['b', 'burnt-toast'], ['c', 'oo']]);
  assert.match(r[0].line, /all 9/);
});
test('links are named by site and only http(s) counts', () => {
  assert.equal(linkOf(post({ links: ['https://www.x.com/a/status/1'] }))?.site, 'X');
  assert.equal(linkOf(post({ links: ['javascript:alert(1)'] })), null);
});
