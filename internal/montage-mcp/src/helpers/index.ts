import readme from '../../../../packages/core/README.md';
import manifestData from '../generated/manifest.json';

import type {
  Manifest,
  ManifestBrand,
  ManifestDummy,
  ManifestIcons,
} from '@montage-ui/cli';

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
  docs: manifestData.index.docs,
  readDoc: (name) =>
    (manifestData.docs as Record<string, string | undefined>)[name],
};

/** Icons and brand marks of the release this server is deployed with. */
export const iconManifest = manifestData.icons as ManifestIcons;
export const brandManifest = manifestData.brand as ManifestBrand;
export const dummyManifest = manifestData.dummy as ManifestDummy;

export const listIcons = () => iconManifest.icons.map(({ name }) => name);

export const getGettingStarted = () => {
  return readme;
};
