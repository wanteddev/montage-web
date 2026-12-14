import { renderAgentRules } from './agent-text';

describe('agent text', () => {
  it('writes the rules for the reader, bullet by bullet', () => {
    const rules = renderAgentRules(
      '# Rules\n\nIntro.\n\n- Run `montage token` first.\n- No hex.\n',
      (rest) => `pnpm exec montage ${rest}`,
    );

    expect(rules).toBe('- Run `pnpm exec montage token` first.\n- No hex.');
  });
});
