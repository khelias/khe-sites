import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { after, test } from 'node:test';
import { RECORD, SOURCES, checkSources, checkout, head, isOnMain } from './last-good-sources.mjs';

const scratch = mkdtempSync(join(tmpdir(), 'last-good-'));
after(() => rmSync(scratch, { recursive: true, force: true }));

const commits = (letter) => Object.fromEntries(SOURCES.map((repo) => [repo, letter.repeat(40)]));
const NEW = commits('a');
const GOOD = { ...NEW, 'khe-architecture': 'b'.repeat(40) };

// A .sources/ with an optional record, and a check that answers in turn.
function setup(record, answers, own = true) {
  const sourcesDir = mkdtempSync(join(scratch, 'sources-'));
  const recordPath = join(sourcesDir, RECORD);
  if (record !== undefined) writeFileSync(recordPath, typeof record === 'string' ? record : JSON.stringify(record));
  const checkedOut = [];
  const run = (onMain = async () => true) =>
    checkSources({
      sourcesDir,
      ownCheck: () => own,
      check: () => answers.shift(),
      onMain,
      headOf: (directory) => NEW[basename(directory)],
      checkOut: (directory, sha) => checkedOut.push([basename(directory), sha]),
    });
  return { run, checkedOut, record: () => readFileSync(recordPath, 'utf8') };
}

test('newest sources that pass become the record', async () => {
  const { run, record } = setup(GOOD, [true]);
  assert.deepEqual(await run(), { used: 'newest', held: [] });
  assert.deepEqual(JSON.parse(record()), NEW);
});

test('a fault in a source falls back to the record and keeps it', async () => {
  const { run, checkedOut, record } = setup(GOOD, [false, true]);
  assert.deepEqual(await run(), { used: 'last-good', held: [`khe-architecture ${NEW['khe-architecture']}`] });
  assert.deepEqual(checkedOut, [['khe-architecture', GOOD['khe-architecture']]]);
  assert.deepEqual(JSON.parse(record()), GOOD);
});

test('no record stays red', async () => {
  const { run, checkedOut } = setup(undefined, [false]);
  await assert.rejects(run(), /no record/);
  assert.deepEqual(checkedOut, []);
});

test('a malformed record stays red before any checkout', async () => {
  for (const record of [
    'not json',
    'null',
    { ...GOOD, 'khe-other': 'c'.repeat(40) },
    { 'khe-architecture': GOOD['khe-architecture'] },
    { ...GOOD, 'khe-homelab': 'main' },
    { ...GOOD, 'khe-homelab': ['c'.repeat(40)] },
  ]) {
    const { run, checkedOut } = setup(record, [false]);
    await assert.rejects(run(), /the record/);
    assert.deepEqual(checkedOut, []);
  }
});

test('a commit that is not on main is never checked out', async () => {
  const record = { ...GOOD, 'khe-homelab': 'c'.repeat(40) };
  const { run, checkedOut } = setup(record, [false]);
  await assert.rejects(run(async (repo) => repo !== 'khe-homelab'), /khe-homelab c+ is not on main/);
  assert.deepEqual(checkedOut, []);
});

test('a fault in khe-sites itself stays red', async () => {
  const own = setup(GOOD, [true], false);
  await assert.rejects(own.run(), /own check fails/);
  assert.deepEqual(own.checkedOut, []);
  assert.deepEqual(JSON.parse(own.record()), GOOD);

  const same = setup(NEW, [false]);
  await assert.rejects(same.run(), /not theirs/);
  assert.deepEqual(same.checkedOut, []);

  const older = setup(GOOD, [false, false]);
  await assert.rejects(older.run(), /last good sources too/);
  assert.deepEqual(JSON.parse(older.record()), GOOD);
});

test('only "ahead" and "identical" count as on main', async () => {
  const answer = (status, code = 200) => async () => ({ status: code, ok: code === 200, json: async () => ({ status }) });
  const sha = 'd'.repeat(40);
  for (const [status, expected] of [['ahead', true], ['identical', true], ['behind', false], ['diverged', false]]) {
    assert.equal(await isOnMain('khe-homelab', sha, { request: answer(status) }), expected, status);
  }
  assert.equal(await isOnMain('khe-homelab', sha, { request: answer(undefined, 404) }), false);
  await assert.rejects(isOnMain('khe-homelab', sha, { request: answer(undefined, 403) }), /answered 403/);
});

test('checkout moves a shallow clone to the older commit and drops what a build left', () => {
  const origin = join(scratch, 'origin');
  const clone = join(scratch, 'clone');
  const env = { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't' };
  const git = (...args) => execFileSync('git', args, { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  git('init', '-q', '-b', 'main', origin);
  const commit = (text) => {
    writeFileSync(join(origin, 'page'), text);
    git('-C', origin, 'add', 'page');
    git('-C', origin, '-c', 'commit.gpgsign=false', 'commit', '-qm', text);
    return git('-C', origin, 'rev-parse', 'HEAD');
  };
  const old = commit('old');
  const fresh = commit('new');
  git('clone', '-q', '--depth=1', `file://${origin}`, clone);
  writeFileSync(join(clone, 'page'), 'changed by a build');
  mkdirSync(join(clone, 'left'));
  writeFileSync(join(clone, 'left', 'over'), 'x');

  assert.equal(head(clone), fresh);
  checkout(clone, old);
  assert.equal(head(clone), old);
  assert.equal(readFileSync(join(clone, 'page'), 'utf8'), 'old');
  assert.equal(git('-C', clone, 'status', '--porcelain', '--ignored'), '');
});

test('a folder that is not its own checkout is refused', () => {
  const plain = mkdtempSync(join(scratch, 'plain-'));
  assert.throws(() => head(plain), /not a git checkout/);
});

test('the workflows check out exactly the sources that can be held back', () => {
  // ci.yml's khe-workspace is the personal-data scan's, which builds nothing.
  for (const name of ['ci.yml', 'deploy.yml']) {
    const workflow = readFileSync(new URL(`../.github/workflows/${name}`, import.meta.url), 'utf8');
    const repos = [...new Set([...workflow.matchAll(/^\s+path: \.sources\/(khe-[a-z-]+)$/gm)].map((match) => match[1]))];
    assert.deepEqual(repos.filter((repo) => repo !== 'khe-workspace').sort(), [...SOURCES].sort(), name);
  }
});
