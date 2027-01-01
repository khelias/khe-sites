// What the build and the check know of the home server page and the decisions page.

// The parts of the house on /architecture/, in reading order: each one's copy key, and how its
// name stands off the point the render gives it in film/names-SHAPE.json. `under` puts it below
// the point; `wide` and `tall` lift it by that many pixels, on a line, clear of its neighbours.
export const houseParts = {
  visitor: { label: 'partVisitor' },
  gate: { label: 'partGate' },
  copies: { label: 'partCopies', wide: 22, tall: 22 },
  backups: { label: 'partBackups' },
  pages: { label: 'partPages' },
  photos: { label: 'partPhotos', wide: 14, tall: 14 },
  passwords: { label: 'partPasswords' },
  home: { label: 'partHome', wide: 16, tall: 20 },
  watch: { label: 'partWatch', under: true, wide: 46, tall: 26 },
  agent: { label: 'partAgent' },
  code: { label: 'partCode' },
  phone: { label: 'partPhone', under: true },
};

// Where each khe-homelab service group stands in the house. Check fails when a group is missing
// here or names no part, so a new one is not left out of the page unnoticed.
export const serviceGroupParts = {
  core: ['gate', 'passwords', 'watch'],
  apps: ['pages'],
  media: ['photos'],
  observability: ['watch'],
  home: ['home'],
};

// Which of the page's four answers tells of each layer in khe-homelab's "## Resilience", by its
// title there; null says the page leaves it out. Check fails when a title changes, which asks for
// a look at the page's words.
export const resilienceAnswers = {
  'Kernel hang: hardware watchdog': 'hang',
  'Unhealthy container: autoheal sidecar': 'app',
  'Runaway service: Compose resource limits': null, // prevents a fault, so there is nothing to see
  'Service down: Uptime Kuma + Telegram push': 'power',
  'Whole homelab or its alerting down: checks from outside': 'power',
  'Whole homelab down, static copy at the edge': 'power',
};

// The public repos that the table of what is public and what is private on /architecture/ leaves out:
// the pages themselves, what the rooms share, a fork and an archived bot. It links every other one
// (`<room>Public` in copy.js). Check fails on a public repo that is in neither, and on one named
// there that is missing or private, which asks for a look at the row's words, the private side's too.
export const reposOffPage = ['khe-sites', 'khe-ui', 'khelias', '.github', 'ha-estfeed', 'khe-deals'];

// The five largest decisions, first on the page: each one's two stages are
// decisions/pairs/<pair>-a.webp, what was chosen, and -b.webp, the other way. Its copy has
// why<id>, price<id> and other<id> beside the question and the answer every decision has.
export const keyDecisions = [
  { id: '022', pair: 'door' },
  { id: '010', pair: 'one' },
  { id: '008', pair: 'build' },
  { id: '001', pair: 'repos' },
  { id: '023', pair: 'press' },
];

// The programs on /architecture/services/: the six on the shelf, then those that keep them running.
// `setup` is what of khe-homelab the page links, and the build fails when it is gone; `repo` is a repo of
// its own, linked instead. Each has its thing, services/<id>.webp, and its words in copy.js: <id>Need for
// the six, <id>What, <id>Why, <id>Other1 and on, <id>Mind. `logo` says that its owner's file,
// services/logos/<id>.svg, stands on it, and how: only where LICENSE-CONTENT names why it may.
export const programs = {
  shelf: [
    { id: 'immich', name: 'Immich', logo: 'tile', site: 'https://immich.app', setup: 'services/media/immich' },
    { id: 'vaultwarden', name: 'Vaultwarden', logo: 'tile', site: 'https://github.com/dani-garcia/vaultwarden', setup: 'services/core/vaultwarden' },
    { id: 'paperless', name: 'Paperless-ngx', logo: 'tile', site: 'https://docs.paperless-ngx.com', setup: 'services/apps/paperless' },
    { id: 'trek', name: 'TREK', site: 'https://github.com/liketrek/TREK', setup: 'services/apps/trek' },
    { id: 'homeassistant', name: 'Home Assistant', logo: 'bare', site: 'https://www.home-assistant.io', repo: 'khe-home-assistant' },
    { id: 'adguard', name: 'AdGuard Home', site: 'https://github.com/AdguardTeam/AdGuardHome', setup: 'services/core/adguard' },
  ],
  under: [
    { id: 'proxmox', name: 'Proxmox® VE', logo: 'tile', site: 'https://www.proxmox.com/en/products/proxmox-virtual-environment/overview', setup: 'infrastructure/proxmox' },
    { id: 'npm', name: 'Nginx Proxy Manager', logo: 'tile', site: 'https://nginxproxymanager.com', setup: 'services/core/nginx-proxy-manager' },
    { id: 'tunnel', name: 'Cloudflare Tunnel', site: 'https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/', setup: 'services/core/cloudflare-tunnel' },
    { id: 'tailscale', name: 'Tailscale', site: 'https://tailscale.com', setup: 'infrastructure/tailscale.md' },
    { id: 'kuma', name: 'Uptime Kuma', logo: 'tile', site: 'https://github.com/louislam/uptime-kuma', setup: 'services/core/uptime-kuma' },
    { id: 'grafana', name: { et: 'Grafana ja Loki', en: 'Grafana and Loki' }, site: 'https://grafana.com/oss/', setup: 'services/observability/grafana' },
  ],
};

export const allPrograms = [...programs.shelf, ...programs.under];

// The public repos that keep their own decisions; the page links the directories.
export const repoDecisionDirs = [
  'khe-study', 'khe-ai-adventure', 'khe-stories', 'khe-deals', 'khe-ui', 'khe-sites', 'khe-home-assistant', 'khe-house3d', 'khe-kuul', 'khe-workshop', 'khe-retk',
].map((repo) => ({ repo, url: `https://github.com/khelias/${repo}/tree/main/docs/decisions` }));

// The decisions in force by topic, in the order the page asks them; the five largest are listed here
// too. Check fails when a decision in force is in no topic or in two, so a new ADR cannot drop off the page.
export const decisionClusters = [
  { key: 'infra', label: 'clusterInfra', ids: ['008', '010', '016', '022', '055'] },
  { key: 'apps', label: 'clusterApps', ids: ['001', '004', '038', '003', '014', '041', '053', '060', '031', '054', '056'] },
  { key: 'public', label: 'clusterPublic', ids: ['035', '012', '029', '019', '061'] },
  { key: 'agents', label: 'clusterAgents', ids: ['007', '023', '027', '059', '057', '037', '044'] },
];
