import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSources, runReportingSourceErrors } from './architecture-sources.mjs';
import { renderArchitecture } from './render-architecture.mjs';
import { fillShareCard } from './ha-page.mjs';
import { renderLanguagePages } from './language-pages.mjs';
import { fillSiteChrome } from './site-header.mjs';
import { builtPages, createAssetStamper } from './asset-versions.mjs';
import { ADDRESSES, securityTxt } from './security-txt.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const apps = ['landing', 'games'];
// The share images' drawings at an app's root: the pages name only the PNGs rendered from them.
const isShareImageSource = (app) => (file) => dirname(file) === join(root, 'src', app) && /^og-image.*\.svg$/.test(basename(file));

async function copyDirectory(from, to, skip = () => false) {
  await mkdir(to, { recursive: true });

  const entries = await readdir(from, { withFileTypes: true });
  for (const entry of entries) {
    const source = join(from, entry.name);
    const target = join(to, entry.name);
    if (entry.isDirectory()) {
      await copyDirectory(source, target, skip);
    } else if (entry.isFile() && !skip(source)) {
      await copyFile(source, target);
    }
  }
}

await runReportingSourceErrors(async () => {
  await rm(dist, { recursive: true, force: true });

  // The package's font, header and footer, then khe-sites' tokens. Its font files are served
  // at /assets/fonts/, where the pages preload one, and the menu's pictures at /assets/menu/.
  const packageFile = (entry) => fileURLToPath(import.meta.resolve(`@khelias/ui/${entry}`));
  const siteHeaderCss = [
    (await readFile(packageFile('font.css'), 'utf8')).replaceAll('./fonts/', '/assets/fonts/'),
    (await readFile(packageFile('site-header.css'), 'utf8')).replaceAll('./menu/', '/assets/menu/'),
    await readFile(packageFile('site-footer.css'), 'utf8'),
    await readFile(join(root, 'src', 'shared', 'site-header.css'), 'utf8'),
  ].join('\n');

  for (const app of apps) {
    const outputDir = join(dist, app);
    await mkdir(join(outputDir, 'assets'), { recursive: true });
    await copyDirectory(join(root, 'src', app), outputDir, isShareImageSource(app));
    await copyFile(join(root, 'src', 'shared', 'site-locale.js'), join(outputDir, 'assets', 'site-locale.js'));
    await copyFile(packageFile('theme'), join(outputDir, 'assets', 'theme.js'));
    await copyFile(packageFile('rooms'), join(outputDir, 'assets', 'rooms.js'));
    await copyFile(packageFile('back'), join(outputDir, 'assets', 'back.js'));
    if (app === 'landing') await copyFile(packageFile('mark.svg'), join(outputDir, 'logo.svg'));
    await copyFile(join(root, 'src', 'shared', 'analytics-consent.js'), join(outputDir, 'assets', 'analytics-consent.js'));
    await copyFile(join(root, 'src', 'shared', 'count-choice.js'), join(outputDir, 'assets', 'count-choice.js'));
    await writeFile(join(outputDir, 'assets', 'site-header.css'), siteHeaderCss);
    await copyFile(join(root, 'src', 'shared', 'site.css'), join(outputDir, 'assets', 'site.css'));
    await mkdir(join(outputDir, '.well-known'));
    await writeFile(join(outputDir, '.well-known', 'security.txt'), securityTxt(ADDRESSES[app]));
    for (const folder of ['fonts', 'menu']) await copyDirectory(join(dirname(packageFile('font.css')), folder), join(outputDir, 'assets', folder));
  }

  const sources = await loadSources();
  await renderArchitecture(join(dist, 'landing'), sources);
  await renderLanguagePages(join(dist, 'landing'));
  await fillShareCard(join(dist, 'landing'), 'ha', 'house');
  await fillShareCard(join(dist, 'landing'), '2026', '2026');

  for (const app of apps) {
    const outputDir = join(dist, app);
    const stamp = createAssetStamper(outputDir);
    for (const page of await builtPages(outputDir)) {
      await writeFile(page, await stamp(fillSiteChrome(await readFile(page, 'utf8'), page, app), page));
    }
  }

  console.log(`Built ${apps.join(' and ')} sites into dist/`);
});
