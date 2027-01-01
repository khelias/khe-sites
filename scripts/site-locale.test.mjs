import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLocaleController } from '../src/shared/site-locale.js';

// A page with one English button, in a browser that forbids storage: reading
// window.localStorage itself throws there.
function stubPage({ search = '', alternate = null } = {}) {
  let click;
  const assigned = [];
  const button = {
    getAttribute: () => 'en',
    setAttribute: () => {},
    addEventListener: (_type, listener) => { click = listener; },
  };
  globalThis.window = {
    location: {
      search,
      hash: '',
      href: `https://khe.ee/${search}`,
      assign: (url) => assigned.push(url),
    },
    history: { replaceState: () => {} },
    get localStorage() {
      throw new DOMException('blocked', 'SecurityError');
    },
  };
  globalThis.document = {
    documentElement: { lang: 'et' },
    addEventListener: () => {},
    querySelector: (selector) => (alternate && selector.startsWith('link[rel="alternate"]')
      ? { getAttribute: () => alternate }
      : null),
    querySelectorAll: (selector) => (selector === '[data-lang-option]' ? [button] : []),
  };
  return { press: () => click(), assigned };
}

const copy = { et: { title: 'Maja' }, en: { title: 'House' } };

test('a page opens and switches language when storage is forbidden', () => {
  const page = stubPage();
  createLocaleController({ copy });
  assert.equal(document.title, 'Maja');
  page.press();
  assert.equal(document.title, 'House');
  assert.equal(document.documentElement.lang, 'en');
});

test('a page per language still goes to the other one', () => {
  const page = stubPage({ alternate: 'https://khe.ee/en/' });
  createLocaleController({ copy, alternatePages: true });
  page.press();
  assert.deepEqual(page.assigned, ['/en/?lang=en']);
});

test('a language switch keeps the state of the page in the history', () => {
  const page = stubPage();
  const written = [];
  window.history.state = { beat: 3 };
  window.history.replaceState = (state) => written.push(state);
  createLocaleController({ copy });
  page.press();
  assert.ok(written.length > 0);
  assert.ok(written.every((state) => state?.beat === 3));
});
