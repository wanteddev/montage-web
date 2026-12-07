import icons from '../../../../docs/generated/icons.json';
import readme from '../../../../packages/core/README.md';
import manifestData from '../generated/manifest.json';

import type { Manifest } from '@montage-ui/cli';

const iconNames = icons.map(({ name }) => name);

const readBundled = <T>(collection: object, slug: string): T => {
  const item = (collection as Record<string, T | undefined>)[slug];

  if (!item) throw new Error(`No manifest for "${slug}".`);

  return item;
};

/** The manifest of the core this server is released with, in the shape the CLI reads. */
export const manifest: Manifest = {
  index: manifestData.index as Manifest['index'],
  readComponent: (slug) => readBundled(manifestData.components, slug),
  readUtility: (slug) => readBundled(manifestData.utilities, slug),
  readTokens: () => manifestData.tokens as ReturnType<Manifest['readTokens']>,
};

export const listIcons = () => iconNames;

export const getGettingStarted = () => {
  return readme;
};
