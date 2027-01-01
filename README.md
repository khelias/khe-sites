# khe-sites

[![CI](https://github.com/khelias/khe-sites/actions/workflows/ci.yml/badge.svg)](https://github.com/khelias/khe-sites/actions/workflows/ci.yml)
[![Deploy](https://github.com/khelias/khe-sites/actions/workflows/deploy.yml/badge.svg)](https://github.com/khelias/khe-sites/actions/workflows/deploy.yml)
[![CodeQL](https://github.com/khelias/khe-sites/actions/workflows/codeql.yml/badge.svg)](https://github.com/khelias/khe-sites/actions/workflows/codeql.yml)

Static source for the public KHE web presence, [khe.ee](https://khe.ee) and
[games.khe.ee](https://games.khe.ee), in plain HTML, CSS and JavaScript, for
anyone curious how one family's sites and homelab fit together.

[![The khe.ee landing page](docs/screenshot.png)](https://khe.ee/en/)

## How it works

- [khe.ee](https://khe.ee) - the landing page and the pages about how it is
  made: the [home server](https://khe.ee/architecture/) (what happens when a
  page is opened, an app crashes, the server freezes or the power goes out,
  what it is made of, what of it all is public and where it is weak), [what to
  run on one](https://khe.ee/architecture/services/) (our programs, why these and what else there is), its [decisions](https://khe.ee/architecture/decisions/) (each a
  question and its answer, with the decision's text on its own page) and
  [agentic development](https://khe.ee/agents/) (how a change is made,
  room by room, and where that is weak), with [a closer look](https://khe.ee/agents/inside/)
  at how it is set up
- [khe.ee/ha](https://khe.ee/ha/) - the Home Assistant 3D house view on a
  made-up house, which
  [khe-home-assistant](https://github.com/khelias/khe-home-assistant) publishes
- [khe.ee/workshop](https://khe.ee/workshop/) - Riiul (Shelf), the household's
  printable parts, which
  [khe-workshop](https://github.com/khelias/khe-workshop) publishes
- [games.khe.ee](https://games.khe.ee) - the launcher that links into the
  game apps, which deploy from their own repos

The architecture pages are built from their public sources, the decisions
and estate index in [khe-architecture](https://github.com/khelias/khe-architecture)
and the stacks in [khe-homelab](https://github.com/khelias/khe-homelab), so
they follow them without anyone copying text across; only each decision's
question and answer is written here. The pages load no
statistics script: visits are counted in front of them ([estate ADR-061](https://github.com/khelias/khe-architecture/blob/main/decisions/061-one-statistics-tool-counts-every-public-site-at-the-edge.md)).

## Run it

```sh
npm ci
npm run check
```

The build reads `khe-architecture` and `khe-homelab` checked out next to this repo, or the paths in their
environment variables. The rules for working on the code are in [AGENTS.md](AGENTS.md).

## Where it runs

Every push to `main` builds both sites and commits them to the branch `site`,
which the homelab fetches every two minutes and serves behind Cloudflare; an hourly copy at the Cloudflare edge answers when the
homelab does not.

## More

- [DESIGN.md](DESIGN.md) - the family look every KHE page shares
- [docs/decisions/](docs/decisions/) - this repo's own decisions
- [AGENTS.md](AGENTS.md) - layout, commands and rules for working on the code

## Licence

The code is MIT, see [LICENSE](LICENSE). The words, pictures and films of the
two sites are not: all rights to them are reserved, except the parts with a
licence of their own, both listed in [LICENSE-CONTENT](LICENSE-CONTENT). The
Estonia puzzle's shape in the landing's opening is from the open data of the
[Republic of Estonia Land and Spatial Development Board](https://geoportaal.maaruum.ee/opendata-licence)
and [Natural Earth](https://www.naturalearthdata.com).
