import { loadManifest } from '../manifest/load';
import { searchComponents } from '../manifest/search';
import { createProject } from '../test/fixture';

import { getComponents, renderComponent } from './component';
import {
  getUtility,
  listUtilities,
  renderUtility,
  renderUtilityList,
} from './utility';

import type { CliError } from '../errors';

const caught = (run: () => unknown) => {
  try {
    run();
  } catch (error) {
    return error as CliError;
  }
};

describe('utility', () => {
  const manifest = loadManifest(createProject());

  it('lists hooks and utilities, naming what each guide also documents', () => {
    expect(renderUtilityList(listUtilities(manifest))).toBe(
      'hooks\n  useThemeControl\n\nutilities\n  Media (respondTo)',
    );
  });

  it('resolves a function to the guide that documents it', () => {
    expect(getUtility(manifest, 'respondTo').name).toBe('Media');
  });

  it('points a hook asked for as a component at the utility command', () => {
    const error = caught(() => getComponents(manifest, ['useThemeControl']));

    expect(error?.code).toBe('ERR_UNKNOWN_COMPONENT');
    expect(error?.message).toContain('montage utility useThemeControl');
  });

  it('finds a hook through search with the command that prints it', () => {
    expect(searchComponents(manifest, 'theme')[0]).toMatchObject({
      kind: 'hook',
      name: 'useThemeControl',
      command: 'montage utility useThemeControl',
    });
  });

  it('prints one section when asked', () => {
    const text = renderUtility(
      getUtility(manifest, 'useThemeControl'),
      '4.4.0',
      'brief',
      'system',
    );

    expect(text).toContain('## System theme\nFollows the OS.');
    expect(text).not.toContain('Returns the theme.');
  });

  it('reads a manifest written before utilities existed as having none', () => {
    expect(
      listUtilities({
        ...manifest,
        index: { ...manifest.index, utilities: undefined },
      }),
    ).toEqual([]);
  });
});

describe('--section', () => {
  const manifest = loadManifest(createProject());
  const button = getComponents(manifest, ['Button'])[0]!;

  it('returns the section with the deeper sections under it', () => {
    const text = renderComponent(button, '4.4.0', 'brief', 'sizes');

    expect(text).toContain(
      '## Sizes\nFour sizes.\n\n### Large\nFor primary actions.',
    );
    expect(text).not.toContain('Shows a spinner.');
    expect(text).not.toContain('See props.');
    expect(text).not.toContain('Button props');
  });

  it('lists the available titles when nothing matches', () => {
    const error = caught(() =>
      renderComponent(button, '4.4.0', 'brief', 'nope'),
    );

    expect(error?.code).toBe('ERR_UNKNOWN_SECTION');
    expect(error?.suggestions).toEqual(['Loading', 'Sizes', 'Large', 'API']);
  });
});
