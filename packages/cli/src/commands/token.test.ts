import { loadManifest } from '../manifest/load';
import { searchComponents } from '../manifest/search';
import { createProject } from '../test/fixture';

import {
  getTokens,
  listTokenGroups,
  renderTokenOverview,
  renderTokens,
} from './token';

describe('token', () => {
  const manifest = loadManifest(createProject());
  const paths = (query: string) =>
    getTokens(manifest, query).groups.map((group) => group.path);

  it('explains how to apply a token and lists the semantic roles without values', () => {
    const text = renderTokenOverview(listTokenGroups(manifest));

    expect(text).toContain('sx={(theme) => ({');
    expect(text).toContain('var(--semantic-foreground-neutral-primary)');
    expect(text).toContain(
      'semantic.foreground.neutral — 텍스트와 아이콘의 기본 색상입니다.',
    );
    expect(text).toContain('atomic (1), breakpoint (1)');
    expect(text).not.toContain('#171719');
  });

  it('returns every group under a path, with or without the root', () => {
    expect(paths('semantic.foreground')).toEqual([
      'semantic.foreground.neutral',
      'semantic.foreground.brand',
    ]);
    expect(paths('foreground.neutral')).toEqual([
      'semantic.foreground.neutral',
    ]);
    expect(paths('foreground-neutral')).toEqual([
      'semantic.foreground.neutral',
    ]);
  });

  it('does not match a path that only shares a prefix of a segment', () => {
    expect(() => getTokens(manifest, 'fore')).toThrow(
      expect.objectContaining({ code: 'ERR_UNKNOWN_TOKEN' }),
    );
  });

  it('finds one token by its path or its css variable', () => {
    expect(
      getTokens(manifest, 'foreground.brand.primary').groups,
    ).toMatchObject([
      { tokens: [{ path: 'semantic.foreground.brand.primary' }] },
    ]);
    expect(
      getTokens(manifest, '--atomic-blue-50').groups[0]?.tokens[0]?.path,
    ).toBe('atomic.blue.50');
  });

  it('prints both themes only when they differ, and no variable where none exists', () => {
    expect(renderTokens(getTokens(manifest, 'foreground.neutral'))).toContain(
      '  semantic.foreground.neutral.primary  var(--semantic-foreground-neutral-primary)  light #171719  dark #F7F7F8',
    );
    expect(renderTokens(getTokens(manifest, 'atomic.blue'))).toContain(
      '  atomic.blue.50  var(--atomic-blue-50)  #0066FF',
    );
    expect(renderTokens(getTokens(manifest, 'breakpoint'))).toContain(
      '  breakpoint.sm  768px',
    );
  });

  it('suggests groups that contain the last segment asked for', () => {
    expect(() => getTokens(manifest, 'background.brand')).toThrow(
      expect.objectContaining({ suggestions: ['semantic.foreground.brand'] }),
    );
  });

  it('suggests what a real part of the path holds when no group names the last segment', () => {
    expect(() => getTokens(manifest, 'semantic.fill')).toThrow(
      expect.objectContaining({ suggestions: ['semantic.foreground'] }),
    );
    expect(() => getTokens(manifest, 'foreground.fill')).toThrow(
      expect.objectContaining({
        suggestions: [
          'semantic.foreground.neutral',
          'semantic.foreground.brand',
        ],
      }),
    );
    expect(() => getTokens(manifest, 'nothing.fill')).toThrow(
      expect.objectContaining({
        suggestions: ['semantic', 'atomic', 'breakpoint'],
      }),
    );
  });

  it('finds the tokens a hex color is, in either theme, the semantic role first', () => {
    expect(paths('0066ff')).toEqual([
      'semantic.foreground.brand',
      'atomic.blue',
    ]);
    expect(paths('#3385FF')).toEqual(['semantic.foreground.brand']);
    expect(() => getTokens(manifest, '#123456')).toThrow(
      expect.objectContaining({ code: 'ERR_UNKNOWN_TOKEN' }),
    );
  });

  it('is found through search by a hex value, ahead of what the other words match', () => {
    expect(
      searchComponents(manifest, 'primary blue 0066FF')
        .sort((a, b) => b.score - a.score)
        .slice(0, 2),
    ).toMatchObject([
      {
        name: 'semantic.foreground.brand.primary',
        command: 'montage token semantic.foreground.brand.primary',
        matched: 'light value #0066FF',
      },
      { name: 'atomic.blue.50' },
    ]);
  });

  it('is found through search by role, with the command that prints it', () => {
    expect(searchComponents(manifest, 'brand')[0]).toMatchObject({
      kind: 'token',
      command: 'montage token semantic.foreground.brand',
    });
  });

  it('reads a manifest written before tokens existed as having none', () => {
    expect(
      listTokenGroups({
        ...manifest,
        index: { ...manifest.index, tokens: undefined },
      }),
    ).toEqual([]);
  });
});
