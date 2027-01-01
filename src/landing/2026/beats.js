/**
 * The story's beats as steps in the browser's history, so the phone's "Back" goes a beat back. A reload, or
 * "Back" from a room's page, finds its beat there. `tell` shows a beat.
 */
export function createBeats(last, tell) {
  const told = () => Math.min(last, history.state?.beat ?? 0);
  // A step back is on its way: a second press before it arrives would leave the story.
  let stepping = false;
  addEventListener('popstate', () => {
    stepping = false;
    // An earlier beat may still have the language that the page was in then.
    const address = new URL(location.href);
    address.searchParams.set('lang', document.documentElement.lang);
    history.replaceState(history.state, '', address);
    tell(told());
  });
  // A page that comes back whole may have been left before the step arrived.
  addEventListener('pageshow', () => { stepping = false; });
  return {
    told,
    go(index) {
      const next = Math.min(last, Math.max(0, index));
      if (next === told() || stepping) return;
      if (next > told()) {
        history.pushState({ beat: next }, '');
        tell(next);
      } else {
        stepping = true;
        history.back();
      }
    },
  };
}
