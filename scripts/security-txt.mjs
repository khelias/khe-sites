// Both sites' /.well-known/security.txt (RFC 9116): where to report a vulnerability. The policy is the
// one GitHub shows for every khelias repository, and it says how; no address is given here.
const POLICY = 'https://github.com/khelias/.github/blob/main/SECURITY.md';

export const ADDRESSES = { landing: 'https://khe.ee', games: 'https://games.khe.ee' };

// The RFC wants an Expires under a year away. The first of this month, eleven months on: the weekly
// deploy keeps moving it, and the file changes once a month only.
export function securityTxt(site, now = new Date()) {
  const expires = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 11, 1));
  return [
    `Contact: ${POLICY}`,
    `Policy: ${POLICY}`,
    `Expires: ${expires.toISOString().replace('.000Z', 'Z')}`,
    'Preferred-Languages: et, en',
    `Canonical: ${site}/.well-known/security.txt`,
    '',
  ].join('\n');
}
