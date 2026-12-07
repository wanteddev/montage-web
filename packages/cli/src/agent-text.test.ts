import fs from 'node:fs';
import path from 'node:path';

import { renderAgentRules, syncSkill } from './agent-text';

const skillPath = path.join(
  process.cwd(),
  '.claude-plugin/montage/skills/montage/SKILL.md',
);

const rulesDoc = fs.readFileSync(
  path.join(process.cwd(), 'docs/data/agent-guides/rules.md'),
  'utf-8',
);

describe('agent text', () => {
  it('matches the generated parts of the montage plugin skill', () => {
    const skill = fs.readFileSync(skillPath, 'utf-8');

    // Run `pnpm --filter @montage-ui/cli run sync:skill` when this fails.
    expect(syncSkill(skill, rulesDoc)).toBe(skill);
  });

  it('writes the rules for the reader, bullet by bullet', () => {
    const rules = renderAgentRules(
      '# Rules\n\nIntro.\n\n- Run `montage token` first.\n- No hex.\n',
      (rest) => `pnpm exec montage ${rest}`,
    );

    expect(rules).toBe('- Run `pnpm exec montage token` first.\n- No hex.');
  });

  it('refuses a skill that lost a generated part', () => {
    expect(() => syncSkill('# skill', rulesDoc)).toThrow('GENERATED:commands');
  });
});
