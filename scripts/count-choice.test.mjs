import assert from 'node:assert/strict';
import { test } from 'node:test';

let run = 0;

// The privacy page after the press of a link, as its script finds it.
async function open(href, cookie) {
  const row = () => ({ hidden: null });
  const link = (countChoice) => {
    const p = row();
    return { p, dataset: { countChoice }, closest: () => p, addEventListener(_type, listener) { this.click = listener; } };
  };
  const page = { off: link('off'), on: link('on'), failed: row(), address: href };
  globalThis.location = { href };
  globalThis.history = { state: null, replaceState: (_state, _title, url) => { page.address = String(url); } };
  globalThis.document = { cookie, querySelectorAll: () => [page.off, page.on], querySelector: () => page.failed };
  await import(`../src/shared/count-choice.js?${(run += 1)}`);
  return page;
}

test('a counted visitor sees the way out, one who left the way back', async () => {
  const counted = await open('https://khe.ee/privacy/?lang=et', 'a=1');
  assert.deepEqual([counted.off.p.hidden, counted.on.p.hidden], [false, true]);
  const left = await open('https://khe.ee/privacy/?lang=et', 'a=1; khe-count=off');
  assert.deepEqual([left.off.p.hidden, left.on.p.hidden], [true, false]);
});

test('the link keeps the language', async () => {
  const { off } = await open('https://games.khe.ee/privacy/?lang=en', '');
  off.click();
  assert.equal(off.href, 'https://games.khe.ee/privacy/?lang=en&count=off#visits');
});

test('the choice leaves the address, so a reload or Back does not choose again', async () => {
  const { address, failed } = await open('https://khe.ee/privacy/?lang=et&count=off#visits', 'khe-count=off');
  assert.equal(address, 'https://khe.ee/privacy/?lang=et#visits');
  assert.equal(failed.hidden, true);
});

test('a choice that was not kept is told', async () => {
  assert.equal((await open('https://khe.ee/privacy/?count=off', '')).failed.hidden, false);
  assert.equal((await open('https://khe.ee/privacy/?count=on', 'khe-count=off')).failed.hidden, false);
  assert.equal((await open('https://khe.ee/privacy/?count=on', '')).failed.hidden, true);
});
