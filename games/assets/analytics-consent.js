// The old consent banner's address. Nobody is asked about statistics any more (estate ADR-061), but
// saved pages still load it, so it stays, asks nothing and forgets the old answer.
try {
  window.localStorage.removeItem('khe.analyticsConsent.v1');
} catch {
  // Blocked storage holds no answer.
}
