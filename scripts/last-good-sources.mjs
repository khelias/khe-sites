// The check step of CI and deploy: khe-sites' own check once, then the check of what is built from
// the sources under .sources/, and when that fails, the same on the commits of the last deploy that
// passed with the newest ones (docs/decisions/002). The workflows keep that record in the Actions
// cache.
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SOURCES = ['khe-architecture', 'khe-homelab', 'khe-home-assistant', 'khe-workshop'];
export const RECORD = 'last-good-sources.json';

class FallbackError extends Error {}

function parseRecord(text) {
  let record;
  try {
    record = JSON.parse(text);
  } catch {
    throw new FallbackError('the record is not JSON');
  }
  if (Object.keys(record ?? {}).sort().join() !== [...SOURCES].sort().join()) {
    throw new FallbackError('the record does not name exactly the four source repos');
  }
  for (const repo of SOURCES) {
    if (typeof record[repo] !== 'string' || !/^[0-9a-f]{40}$/.test(record[repo])) {
      throw new FallbackError(`the record's ${repo} commit is not 40 hex digits`);
    }
  }
  return record;
}

// GitHub serves the commits of a repo's forks under its own address, and the deploy runs what it
// checks out on the homelab. "ahead" or "identical" means main contains the commit.
export async function isOnMain(repo, sha, { token, request = fetch } = {}) {
  const response = await request(`https://api.github.com/repos/khelias/${repo}/compare/${sha}...main?per_page=1`, {
    headers: {
      accept: 'application/vnd.github+json',
      'user-agent': 'khe-sites',
      ...(token && { authorization: `Bearer ${token}` }),
    },
  });
  if (response.status === 404) return false;
  if (!response.ok) throw new FallbackError(`GitHub answered ${response.status} about ${repo}`);
  const { status } = await response.json();
  return status === 'ahead' || status === 'identical';
}

const git = (directory, ...args) =>
  execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();

export function head(directory) {
  // Without its own .git, git would answer for, and later rewrite, the khe-sites checkout above it.
  if (!existsSync(join(directory, '.git'))) throw new FallbackError(`${directory} is not a git checkout`);
  return git(directory, 'rev-parse', 'HEAD');
}

export function checkout(directory, sha) {
  git(directory, 'fetch', '--quiet', '--depth=1', 'origin', sha);
  git(directory, 'checkout', '--quiet', '--force', '--detach', sha);
  git(directory, 'clean', '--quiet', '-ffdx');
}

export async function checkSources({ sourcesDir, ownCheck, check, onMain, headOf = head, checkOut = checkout }) {
  // What no older source can mend stays red without a fallback.
  if (!ownCheck()) throw new FallbackError("khe-sites' own check fails");
  const newest = Object.fromEntries(SOURCES.map((repo) => [repo, headOf(join(sourcesDir, repo))]));
  const recordPath = join(sourcesDir, RECORD);
  if (check()) {
    writeFileSync(recordPath, `${JSON.stringify(newest)}\n`);
    return { used: 'newest', held: [] };
  }
  if (!existsSync(recordPath)) throw new FallbackError('there is no record of good sources');
  const good = parseRecord(readFileSync(recordPath, 'utf8'));
  const changed = SOURCES.filter((repo) => good[repo] !== newest[repo]);
  if (changed.length === 0) {
    throw new FallbackError('the sources are those of the last good deploy, so the fault is not theirs');
  }
  // All of them before the first checkout.
  for (const repo of changed) {
    if (!(await onMain(repo, good[repo]))) throw new FallbackError(`${repo} ${good[repo]} is not on main`);
  }
  for (const repo of changed) checkOut(join(sourcesDir, repo), good[repo]);
  if (!check()) throw new FallbackError('the check fails with the last good sources too');
  return { used: 'last-good', held: changed.map((repo) => `${repo} ${newest[repo]}`) };
}

async function main() {
  const root = dirname(dirname(fileURLToPath(import.meta.url)));
  // The check runs the source repos' own build scripts, which need no token.
  const { GITHUB_TOKEN: token, ...env } = process.env;
  const npm = (script) => spawnSync('npm', ['run', script], { cwd: root, env, stdio: 'inherit' }).status === 0;
  const { used, held } = await checkSources({
    sourcesDir: join(root, '.sources'),
    ownCheck: () => npm('check:own'),
    check: () => npm('check:sources'),
    onMain: (repo, sha) => isOnMain(repo, sha, { token }),
  });
  if (used === 'last-good') {
    console.log(`::warning title=The newest sources fail the check::Passed with the last good ones. Held back: ${held.join(', ')}`);
  }
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `used=${used}\nheld=${held.join(', ')}\n`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    await main();
  } catch (error) {
    if (!(error instanceof FallbackError)) throw error;
    console.log(`::error title=Check failed::Nothing to publish: ${error.message}`);
    process.exitCode = 1;
  }
}
