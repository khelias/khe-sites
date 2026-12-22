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

// The five decisions section: each names its ADRs and a copy-key prefix
// (`<key>Title`, `<key>Buys`, `<key>Costs`).
export const keyDecisions = [
  { ids: ['022'], key: 'kd022' },
  { ids: ['010'], key: 'kd010' },
  { ids: ['008'], key: 'kd008' },
  { ids: ['001', '014'], key: 'kd001' },
  { ids: ['023'], key: 'kd023' },
];

// The public repos that keep their own decisions; the page links the directories.
export const repoDecisionDirs = [
  'khe-study', 'khe-ai-adventure', 'khe-stories', 'khe-deals', 'khe-ui', 'khe-sites', 'khe-home-assistant', 'khe-house3d', 'khe-workshop',
].map((repo) => ({ repo, url: `https://github.com/khelias/${repo}/tree/main/docs/decisions` }));

// The decisions in force by topic, for the filters on the decisions page. Check fails when a
// decision in force is in no cluster or in two, so a new ADR cannot drop off the page.
export const decisionClusters = [
  { key: 'infra', label: 'clusterInfra', ids: ['008', '010', '016', '022', '055'] },
  { key: 'apps', label: 'clusterApps', ids: ['001', '003', '004', '014', '031', '038', '041', '043', '047', '053', '054'] },
  { key: 'public', label: 'clusterPublic', ids: ['012', '019', '029', '035'] },
  { key: 'agents', label: 'clusterAgents', ids: ['007', '023', '027', '037', '044'] },
];
