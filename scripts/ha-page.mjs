import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { replaceMarker, SITE } from './architecture-sources.mjs';
import { pageShareCard, sharePicture } from './language-pages.mjs';

// /ha/: a window on /ha/demo/ under the header, which khe-home-assistant builds and
// publishes itself (estate ADR-001). The page is written in Estonian and translated in place
// (ADR-001 point 5), so its share card is the Estonian one. /2026/, the year's story, is the same.
export async function fillShareCard(landingDir, folder, picture) {
  const page = join(landingDir, folder, 'index.html');
  const html = await readFile(page, 'utf8');
  const share = pageShareCard(html, page, `${SITE}/${folder}/`, 'et', sharePicture(picture));
  await writeFile(page, replaceMarker(html, 'share-card', share.join('\n  '), page));
}
