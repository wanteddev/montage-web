import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { CliError } from '../errors';
import { loadManifest } from '../manifest/load';
import { searchComponents } from '../manifest/search';
import { createProject } from '../test/fixture';

import { getComponents, listComponents, renderComponent } from './component';

describe('component', () => {
  const manifest = loadManifest(createProject());
  const getComponent = (name: string) => getComponents(manifest, [name])[0]!;

  it('resolves a sub-component to the component that owns it', () => {
    const answer = getComponent('ModalContent');

    expect(answer.component.name).toBe('Modal');
    expect(answer.requested).toEqual(['ModalContent']);
    expect(renderComponent(answer, '4.4.0', 'brief')).toContain(
      'ModalContent props\n  gap: string',
    );
  });

  it('matches names regardless of case and separators', () => {
    expect(getComponent('button').component.slug).toBe('button');
    expect(getComponent('modal-content').requested).toEqual(['ModalContent']);
  });

  it('answers once for several exports of the same component', () => {
    const answers = getComponents(manifest, [
      'Modal',
      'ModalContent',
      'Button',
    ]);

    expect(answers.map((answer) => answer.requested)).toEqual([
      ['Modal', 'ModalContent'],
      ['Button'],
    ]);
  });

  it('suggests the closest names for an unknown component', () => {
    const error = (() => {
      try {
        getComponent('Buton');
      } catch (caught) {
        return caught as CliError;
      }
    })();

    expect(error).toBeInstanceOf(CliError);
    expect(error?.code).toBe('ERR_UNKNOWN_COMPONENT');
    expect(error?.suggestions).toEqual(['Button']);
  });

  it('collapses breakpoint props into one line naming what they override', () => {
    const text = renderComponent(getComponent('Button'), '4.4.0', 'brief');

    expect(text).toContain(
      'sm: responsive override per breakpoint of size, fullWidth',
    );
    expect(text).not.toContain('Merge<Pick');
  });

  it('prints guide text only at full detail', () => {
    const answer = getComponent('Button');

    expect(renderComponent(answer, '4.4.0', 'brief')).not.toContain(
      'Shows a spinner.',
    );
    expect(renderComponent(answer, '4.4.0', 'full')).toContain(
      '## Loading\nShows a spinner.',
    );
  });

  it('filters the list by category and rejects an unknown one', () => {
    expect(
      listComponents(manifest, 'actions').map((entry) => entry.name),
    ).toEqual(['Button']);
    expect(() => listComponents(manifest, 'nope')).toThrow(CliError);
  });

  it('ranks a guide named by the whole query above a one-word name match', () => {
    expect(searchComponents(manifest, 'bottom sheet')[0]?.name).toBe('Modal');
  });

  it('finds a component by a keyword, in Korean with a particle attached', () => {
    const top = (query: string) => searchComponents(manifest, query)[0];

    expect(top('팝업')).toMatchObject({
      name: 'Modal',
      matched: 'keyword 팝업',
    });
    expect(top('팝업을')?.name).toBe('Modal');
    expect(top('바텀시트로')?.name).toBe('Modal');
    expect(top('dialog')?.name).toBe('Modal');
    expect(top('하단 시트')).toMatchObject({
      name: 'Modal',
      matched: 'keyword 하단 시트',
    });
    // A word cut short must not match as a part of another keyword.
    expect(searchComponents(manifest, '텀시트로')).toEqual([]);
    expect(searchComponents(manifest, '없는단어')).toEqual([]);
  });

  it('ranks a name match above a guide match', () => {
    expect(
      searchComponents(manifest, 'button').map((result) => result.name),
    ).toEqual(['Button']);
    expect(searchComponents(manifest, 'sheet')[0]).toMatchObject({
      name: 'Modal',
      matched: 'guide Bottom sheet',
    });
  });
});

describe('loadManifest', () => {
  it('reports a project without core', () => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'montage-cli-empty-'));

    expect(() => loadManifest(cwd)).toThrow(
      expect.objectContaining({ code: 'ERR_CORE_NOT_FOUND' }),
    );
  });

  it('reports a core that predates the manifest', () => {
    const cwd = createProject();

    fs.rmSync(path.join(cwd, 'node_modules/@montage-ui/core/dist'), {
      recursive: true,
    });

    expect(() => loadManifest(cwd)).toThrow(
      expect.objectContaining({ code: 'ERR_MANIFEST_NOT_FOUND' }),
    );
  });
});
