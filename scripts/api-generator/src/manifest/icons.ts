import fs from 'node:fs';
import path from 'node:path';

import { MANIFEST_SCHEMA_VERSION } from '../../../../packages/cli/src/manifest/types';
import { readIcons } from '../icons';

import type {
  ManifestIcon,
  ManifestIcons,
} from '../../../../packages/cli/src/manifest/types';
import type { IconSource } from '../icons';

const KEYWORDS = /^키워드\s*[:：]\s*(.*)$/;
const STYLE = /^속성\s*[:：]\s*(.*)$/;

/**
 * Splits the description the Figma sync writes into what it says. The lines
 * are `키워드: a, b` (words to find the icon by), `속성: Outlined` (its drawing
 * style), and free text saying when to use it.
 */
export const parseIcon = ({ name, description }: IconSource): ManifestIcon => {
  const text: Array<string> = [];
  const keywords: Array<string> = [];
  let style: string | undefined;

  for (const line of description.split('\n')) {
    const keywordLine = line.match(KEYWORDS);
    const styleLine = line.match(STYLE);

    if (keywordLine) {
      keywords.push(
        ...keywordLine[1]
          .split(',')
          .map((keyword) => keyword.trim())
          .filter(Boolean),
      );
    } else if (styleLine) {
      style = styleLine[1].trim();
    } else if (line.trim()) {
      text.push(line.trim());
    }
  }

  return {
    name,
    ...(text.length > 0 && { description: text.join(' ') }),
    keywords: Array.from(new Set(keywords)),
    ...(style && { style }),
  };
};

const isEntry = process.argv[1]
  ? path.resolve(process.argv[1]) === import.meta.filename
  : false;

if (isEntry) {
  const packageDirectory = path.join(process.cwd(), '../../packages/icon');
  const { name, version } = JSON.parse(
    fs.readFileSync(path.join(packageDirectory, 'package.json'), 'utf-8'),
  ) as { name: string; version: string };
  const manifest: ManifestIcons = {
    schemaVersion: MANIFEST_SCHEMA_VERSION,
    version,
    package: name,
    icons: readIcons().map(parseIcon),
  };
  const outputDirectory = path.join(packageDirectory, 'dist/manifest');

  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(
    path.join(outputDirectory, 'icons.json'),
    JSON.stringify(manifest),
  );

  console.log(
    `icon manifest: ${manifest.icons.length} icons → ${outputDirectory}`,
  );
}
