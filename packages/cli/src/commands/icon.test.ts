import fs from 'node:fs';
import path from 'node:path';

import { loadBrandManifest, loadIconManifest } from '../manifest/load';
import { createProject } from '../test/fixture';

import { brandSearchResults, renderBrand } from './brand';
import { iconSearchResults, renderIconMatches, searchIcons } from './icon';

import type { CliError } from '../errors';
import type { ManifestBrand, ManifestIcons } from '../manifest/types';

const icons: ManifestIcons = {
  schemaVersion: 1,
  version: '4.5.0',
  package: '@montage-ui/icon',
  icons: [
    {
      name: 'IconTrash',
      description: '내용을 삭제할 때 사용합니다.',
      keywords: ['휴지통', 'Delete', '삭제'],
      style: 'Outlined',
    },
    {
      name: 'IconBookmark',
      description: '저장할 때 사용합니다.',
      keywords: ['북마크', 'Save'],
      style: 'Outlined',
    },
    {
      name: 'IconBookmarkFill',
      description: '저장할 때 사용합니다.',
      keywords: ['북마크', 'Save'],
      style: 'Solid',
    },
    { name: 'IconArrowLeft', keywords: ['Arrow', '화살표'] },
    { name: 'IconSymbol', keywords: [] },
  ],
};

const brand: ManifestBrand = {
  schemaVersion: 1,
  version: '4.5.0',
  package: '@montage-ui/brand',
  assets: [
    {
      schemaVersion: 1,
      name: 'LogoWanted',
      slug: 'logo-wanted',
      description: 'The full wordmark.',
      guidelines: ['Use it as it is.'],
      examples: ['<LogoWanted />'],
      props: [
        {
          name: 'width',
          type: 'string | number',
          required: false,
          defaultValue: '112',
        },
      ],
    },
  ],
};

const names = (query: string) =>
  searchIcons(icons, query).matches.map((match) => match.name);

const install = (cwd: string, name: string, files: Record<string, unknown>) => {
  const directory = path.join(cwd, 'node_modules', name);

  for (const [file, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(directory, file)), { recursive: true });
    fs.writeFileSync(path.join(directory, file), JSON.stringify(content));
  }
};

const caught = (run: () => unknown) => {
  try {
    run();
  } catch (error) {
    return error as CliError;
  }
};

describe('icon', () => {
  it('finds an icon by a keyword in either language, with its import line', () => {
    expect(names('삭제')).toEqual(['IconTrash']);
    expect(searchIcons(icons, 'delete').matches[0]).toMatchObject({
      name: 'IconTrash',
      import: "import { IconTrash } from '@montage-ui/icon';",
      matched: 'keyword Delete',
    });
  });

  it('reads an export name as its words', () => {
    expect(names('IconTrash')).toEqual(['IconTrash']);
    expect(names('arrow left')).toEqual(['IconArrowLeft']);
    expect(names('arrow left icons')).toEqual(['IconArrowLeft']);
  });

  it('narrows by drawing style, and needs every word to match', () => {
    expect(names('북마크')).toEqual(['IconBookmark', 'IconBookmarkFill']);
    expect(names('북마크 solid')).toEqual(['IconBookmarkFill']);
    expect(names('북마크 arrow')).toEqual([]);
  });

  it('says how many matches the limit left out', () => {
    const result = searchIcons(icons, 'icon bookmark', 1);

    expect(result).toMatchObject({ total: 2 });
    expect(renderIconMatches('bookmark', result)).toContain('1 more match');
  });

  it('joins the general search with a command that shows the icon', () => {
    expect(iconSearchResults(icons, 'trash')[0]).toMatchObject({
      kind: 'icon',
      command: 'montage icon IconTrash',
    });
  });

  it('reads the manifest of the icon package the project installs', () => {
    const cwd = createProject();

    expect(caught(() => loadIconManifest(cwd))?.code).toBe(
      'ERR_ICON_PACKAGE_NOT_FOUND',
    );

    install(cwd, '@montage-ui/icon', { 'package.json': { version: '4.4.0' } });
    expect(caught(() => loadIconManifest(cwd))?.code).toBe(
      'ERR_MANIFEST_NOT_FOUND',
    );

    install(cwd, '@montage-ui/icon', { 'dist/manifest/index.json': icons });
    expect(caught(() => loadIconManifest(cwd))?.code).toBe(
      'ERR_MANIFEST_NOT_FOUND',
    );

    install(cwd, '@montage-ui/icon', {
      'dist/manifest/index.json': icons,
      'dist/manifest/icons.json': { schemaVersion: 1, icons: icons.icons },
    });
    expect(loadIconManifest(cwd).icons).toHaveLength(5);
  });
});

describe('brand', () => {
  it('prints every asset with its props, guidelines and examples', () => {
    const text = renderBrand(brand);

    expect(text).toContain('@montage-ui/brand 4.5.0\n\nLogoWanted');
    expect(text).toContain('width: string | number = 112');
    expect(text).toContain('- Use it as it is.');
    expect(text).toContain('<LogoWanted />');
  });

  it('joins the general search by name', () => {
    expect(brandSearchResults(brand, 'logo')[0]).toMatchObject({
      kind: 'brand',
      command: 'montage brand',
      name: 'LogoWanted',
    });
    expect(brandSearchResults(brand, 'button')).toEqual([]);
  });

  it('reads the manifest of the brand package the project installs', () => {
    const cwd = createProject();

    expect(caught(() => loadBrandManifest(cwd))?.code).toBe(
      'ERR_BRAND_PACKAGE_NOT_FOUND',
    );

    install(cwd, '@montage-ui/brand', {
      'dist/manifest/index.json': brand,
      'dist/manifest/assets/logo-wanted.json': brand.assets[0],
    });
    install(cwd, '@montage-ui/brand', { 'package.json': { version: '4.5.0' } });
    expect(loadBrandManifest(cwd).assets[0]?.name).toBe('LogoWanted');
  });
});
