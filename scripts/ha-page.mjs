import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { replaceMarker, SITE } from './architecture-sources.mjs';
import { pageShareCard, sharePicture } from './language-pages.mjs';

// /ha/: the page's title over a window on /ha/demo/, which khe-home-assistant builds and
// publishes itself (estate ADR-001). The page is written in Estonian and translated in place
// (ADR-001 point 5), so its share card is the Estonian one.
export async function fillHaPage(landingDir) {
  const page = join(landingDir, 'ha', 'index.html');
  const html = await readFile(page, 'utf8');
  const share = pageShareCard(html, page, `${SITE}/ha/`, 'et', sharePicture('house'));
  await writeFile(page, replaceMarker(html, 'share-card', share.join('\n  '), page));
}
