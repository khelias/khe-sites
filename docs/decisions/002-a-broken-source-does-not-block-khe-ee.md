# ADR-002: A broken source does not block khe.ee; the deploy publishes the last good commits

- **Status:** Accepted (2026-12-23), narrowed 2026-12-24: khe-home-assistant is no source since it publishes the house demo itself ([estate ADR-001](https://github.com/khelias/khe-architecture/blob/main/decisions/001-repo-per-product.md))
- **Related:** [estate ADR-012](https://github.com/khelias/khe-architecture/blob/main/decisions/012-estate-architecture-is-public.md) (the decisions read at build), [estate ADR-044](https://github.com/khelias/khe-architecture/blob/main/decisions/044-agent-loop-numbers-are-a-counts-only-snapshot-here.md) (the numbers read at build), [estate ADR-043](https://github.com/khelias/khe-architecture/blob/main/decisions/043-household-parts-are-public-source-built-into-khe-sites.md) (the workshop read at build)

## Context

CI and deploy build khe.ee from this repo and from the `main` of three
others: khe-architecture, khe-homelab and khe-workshop.
A mistake in any of them failed the check, so nothing could be published
until it was mended there, a fix to khe.ee's own pages included.

## Decision

1. **The newest sources first.** CI and deploy check the three `main`s as
   before, through `scripts/last-good-sources.mjs`.
2. **A deploy that passes with them records their commits** in the GitHub
   Actions cache, which pull requests can read and which needs no
   permission.
3. **When the check fails on the sources, the recorded commits are
   checked.** khe-sites' own lint and tests run once, before, and their
   failure is red at once. The deploy publishes the recorded commits and
   then ends red, naming the newest commits it held back; CI passes with a
   warning. With no record, or when the recorded commits fail too, both are
   red and nothing is published.
4. **A recorded commit is checked out only when it is on that repo's
   `main`.** The record names exactly the three repos, each by 40 hex
   digits, and GitHub's compare API must say `main` contains the commit:
   GitHub also serves a fork's commits under the repo's address, and the
   deploy runs what it checks out on the homelab.

## Alternatives considered

- **A record published on khe.ee.** Cloudflare challenges GitHub's hosted
  runners, so CI could not read it.
- **Sources pinned to commits, with a pull request to move each pin.** A
  pull request for every changed decision and part.
- **A fallback per source.** It would have to tell which of the three broke
  the check; all of those that changed since the record are held back
  together.

## Consequences

- After a broken source commit, the pages built from the three repos (the
  workshop, the architecture, decisions and agents pages)
  may be behind until the red deploy is looked at. A change there that was
  fine is held back with the broken one, a removal too: what one source
  has since taken down is published again until the red deploy is mended.
- A pull request here that needs a newer source than the record holds, and
  one that only fails with the newest sources, can pass with the warning;
  the deploy that follows ends red.
- GitHub drops a cache nothing has read for seven days. Every CI and deploy
  run reads the record, and the weekly schedule writes it; after a longer
  gap a broken source blocks again, as before.
