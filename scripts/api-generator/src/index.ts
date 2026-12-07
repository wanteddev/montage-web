import fs from 'node:fs';
import path from 'node:path';

import { getComponentApi } from './component-api';
import { readIcons } from './icons';

const componentApi = getComponentApi();

const outputDirectory = path.join(process.cwd(), '../../docs/generated');

if (!fs.existsSync(outputDirectory)) {
  fs.mkdirSync(outputDirectory, { recursive: true });
}

fs.writeFileSync(
  path.join(outputDirectory, 'api.json'),
  JSON.stringify(componentApi, null, 2),
);

fs.writeFileSync(
  path.join(outputDirectory, 'icons.json'),
  JSON.stringify(readIcons(), null, 2),
);
