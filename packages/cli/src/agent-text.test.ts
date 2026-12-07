import fs from 'node:fs';
import path from 'node:path';

import { syncSkill } from './agent-text';

const skillPath = path.join(
  process.cwd(),
  '.claude-plugin/montage/skills/montage/SKILL.md',
);

describe('agent text', () => {
  it('matches the generated parts of the montage plugin skill', () => {
    const skill = fs.readFileSync(skillPath, 'utf-8');

    // Run `pnpm --filter @montage-ui/cli run sync:skill` when this fails.
    expect(syncSkill(skill)).toBe(skill);
  });

  it('refuses a skill that lost a generated part', () => {
    expect(() => syncSkill('# skill')).toThrow('GENERATED:commands');
  });
});
