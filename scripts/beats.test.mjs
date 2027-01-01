// The 2026 story's "Back" (src/landing/2026/beats.js): a beat back, and out of the story only from its start.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createBeats } from '../src/landing/2026/beats.js';

/** A page with a history whose steps back arrive only on `arrive()`, as a browser's do later. */
function openStory(entries = [{ state: null, href: 'https://khe.ee/2026/?lang=et' }]) {
  let at = entries.length - 1;
  let pending = 0;
  let onPopState;
  const shown = [];
  globalThis.document = { documentElement: { lang: 'et' } };
  globalThis.location = { get href() { return entries[at].href; } };
  globalThis.addEventListener = (type, listener) => { if (type === 'popstate') onPopState = listener; };
  globalThis.history = {
    get state() { return entries[at].state; },
    pushState(state) { entries.splice(++at, Infinity, { state, href: entries[at - 1].href }); },
    replaceState(state, _title, to) { entries[at] = { state, href: String(to) }; },
    back() { pending++; },
  };
  const arrive = () => {
    at -= pending;
    pending = 0;
    onPopState();
  };
  return { ...createBeats(8, (beat) => shown.push(beat)), shown, arrive, entries, at: () => at };
}

test('"Back" goes a beat back, and the story knows its beat after a reload', () => {
  const story = openStory();
  story.go(1);
  story.go(2);
  history.back();
  story.arrive();
  assert.deepEqual(story.shown, [1, 2, 1]);
  assert.equal(openStory(story.entries.slice(0, 2)).told(), 1);
});

test('two quick presses on the story\'s own back take one step and never leave it', () => {
  const story = openStory();
  story.go(1);
  story.go(0);
  story.go(0);
  story.arrive();
  assert.equal(story.at(), 0);
  assert.deepEqual(story.shown, [1, 0]);
  story.go(-1);
  assert.equal(story.at(), 0);
});

test('an earlier beat takes the language that the page is in now', () => {
  const story = openStory();
  story.go(1);
  document.documentElement.lang = 'en';
  history.back();
  story.arrive();
  assert.equal(location.href, 'https://khe.ee/2026/?lang=en');
});
