import fs from 'node:fs';
import path from 'node:path';

import { syncSkill } from '../dist/agent-text.mjs';

/**
 * Rewrites the generated parts of the `montage` plugin skill from the text
 * `montage init` uses. Run it after changing `src/agent-text.ts`; a test
 * fails while the two are apart.
 */
const skillPath = path.join(
  import.meta.dirname,
  '../../../.claude-plugin/montage/skills/montage/SKILL.md',
);
const rulesDoc = fs.readFileSync(
  path.join(import.meta.dirname, '../../../docs/data/agent-guides/rules.md'),
  'utf-8',
);
const current = fs.readFileSync(skillPath, 'utf-8');
const next = syncSkill(current, rulesDoc);

if (current === next) {
  console.log('skill: up to date');
} else {
  fs.writeFileSync(skillPath, next);
  console.log(`skill: updated ${path.relative(process.cwd(), skillPath)}`);
}
