// The privacy pages' link that leaves a visitor out of the visit counts. Cloudflare answers it with
// the cookie (khe-homelab infrastructure/edge-count/src/choice.mjs); the page only shows the choice.
const out = /(?:^|;\s*)khe-count=off(?:;|$)/.test(document.cookie);
const url = new URL(location.href);
const asked = url.searchParams.get('count');

for (const link of document.querySelectorAll('[data-count-choice]')) {
  const { countChoice } = link.dataset;
  link.closest('p').hidden = (countChoice === 'off') === out;
  link.addEventListener('click', () => {
    const to = new URL(location.href);
    to.searchParams.set('count', countChoice);
    to.hash = 'visits';
    link.href = to.href;
  });
}
if (asked) {
  document.querySelector('[data-count-failed]').hidden = (asked === 'off') === out;
  // Or a reload or Back would choose again.
  url.searchParams.delete('count');
  history.replaceState(history.state, '', url);
}
