import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import type {
  ManifestComponent,
  ManifestIndex,
  ManifestUtility,
} from '../manifest/types';

const button: ManifestComponent = {
  schemaVersion: 1,
  name: 'Button',
  slug: 'button',
  package: '@montage-ui/core',
  category: 'actions',
  description: 'A clickable element.',
  exports: [
    {
      name: 'Button',
      props: [
        {
          name: 'variant',
          type: '"solid" | "outlined"',
          required: false,
          defaultValue: '"solid"',
          description: 'The variant of the button.',
        },
        {
          name: 'sm',
          type: 'Merge<Pick<ButtonDefaultProps, "size" | "fullWidth">, {}>',
          required: false,
        },
      ],
    },
  ],
  guides: [
    {
      slug: 'button',
      title: 'Button',
      category: 'actions',
      path: 'docs/components/actions/button/web',
      variants: [
        {
          key: 'Variants',
          options: [{ label: 'Solid', props: { variant: 'solid' } }],
        },
      ],
      sections: [
        {
          title: 'Loading',
          level: 2,
          text: 'Shows a spinner.',
          examples: ['<Button loading>Save</Button>'],
        },
        { title: 'Sizes', level: 2, text: 'Four sizes.', examples: [] },
        {
          title: 'Large',
          level: 3,
          text: 'For primary actions.',
          examples: [],
        },
        { title: 'API', level: 2, text: 'See props.', examples: [] },
      ],
    },
  ],
};

const modal: ManifestComponent = {
  schemaVersion: 1,
  name: 'Modal',
  slug: 'modal',
  package: '@montage-ui/core',
  category: 'presentation',
  exports: [
    { name: 'Modal', props: [] },
    {
      name: 'ModalContent',
      props: [{ name: 'gap', type: 'string', required: false }],
    },
  ],
  guides: [
    {
      slug: 'bottom-sheet',
      title: 'Bottom sheet',
      category: 'presentation',
      path: 'docs/components/presentation/bottom-sheet/web',
      variants: [],
      sections: [],
    },
  ],
};

const media: ManifestUtility = {
  schemaVersion: 1,
  name: 'Media',
  slug: 'media',
  kind: 'utility',
  package: '@montage-ui/core',
  path: 'docs/utilities/web-utilities/media',
  names: ['Media', 'respondTo'],
  sections: [
    { title: 'respondTo', level: 2, text: 'Below a breakpoint.', examples: [] },
  ],
};

const useThemeControl: ManifestUtility = {
  schemaVersion: 1,
  name: 'useThemeControl',
  slug: 'use-theme-control',
  kind: 'hook',
  package: '@montage-ui/core',
  description: 'Reads and changes the theme.',
  path: 'docs/utilities/web-utilities/use-theme-control',
  names: ['useThemeControl'],
  sections: [
    {
      title: 'Introduce',
      level: 2,
      text: 'Returns the theme.',
      examples: ['const { theme, setTheme } = useThemeControl();'],
    },
    { title: 'System theme', level: 2, text: 'Follows the OS.', examples: [] },
  ],
};

const utilities = [media, useThemeControl];

/** A project directory whose installed core ships the given manifest. */
const bottomNavigation: ManifestComponent = {
  schemaVersion: 1,
  name: 'BottomNavigation',
  slug: 'bottom-navigation',
  package: '@montage-ui/core',
  category: 'navigations',
  exports: [{ name: 'BottomNavigation', props: [] }],
  guides: [],
};

export const createProject = (
  components: Array<ManifestComponent> = [button, modal, bottomNavigation],
) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'montage-cli-'));
  const core = path.join(cwd, 'node_modules/@montage-ui/core');
  const index: ManifestIndex = {
    schemaVersion: 1,
    version: '4.4.0',
    package: '@montage-ui/core',
    components: components.map((component) => ({
      name: component.name,
      slug: component.slug,
      category: component.category,
      description: component.description,
      exports: component.exports.map((item) => item.name),
    })),
    utilities: utilities.map((utility) => ({
      name: utility.name,
      slug: utility.slug,
      kind: utility.kind,
      description: utility.description,
      names: utility.names,
    })),
  };

  fs.mkdirSync(path.join(core, 'dist/manifest/components'), {
    recursive: true,
  });
  fs.writeFileSync(
    path.join(core, 'package.json'),
    JSON.stringify({ name: '@montage-ui/core', version: '4.4.0' }),
  );
  fs.writeFileSync(
    path.join(core, 'dist/manifest/index.json'),
    JSON.stringify(index),
  );

  fs.mkdirSync(path.join(core, 'dist/manifest/utilities'), { recursive: true });

  for (const utility of utilities) {
    fs.writeFileSync(
      path.join(core, 'dist/manifest/utilities', `${utility.slug}.json`),
      JSON.stringify(utility),
    );
  }

  for (const component of components) {
    fs.writeFileSync(
      path.join(core, 'dist/manifest/components', `${component.slug}.json`),
      JSON.stringify(component),
    );
  }

  return cwd;
};
