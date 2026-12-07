import fs from 'node:fs';
import path from 'node:path';

import { CliError } from '../errors';

import { MANIFEST_SCHEMA_VERSION } from './types';

import type {
  ManifestComponent,
  ManifestIndex,
  ManifestTokens,
  ManifestUtility,
} from './types';

const CORE_PACKAGE = '@montage-ui/core';

export type Manifest = {
  index: ManifestIndex;
  readComponent: (slug: string) => ManifestComponent;
  readUtility: (slug: string) => ManifestUtility;
  readTokens: () => ManifestTokens;
};

const readJson = <T>(filePath: string): T =>
  JSON.parse(fs.readFileSync(filePath, 'utf-8'));

/**
 * Walks up from `cwd` like Node does, but by hand: `require.resolve` also
 * searches NODE_PATH, which package-manager shims point at their own store,
 * so it can answer with a core the project does not depend on.
 */
const findCorePackage = (cwd: string) => {
  let directory = cwd;

  for (;;) {
    const candidate = path.join(
      directory,
      'node_modules',
      CORE_PACKAGE,
      'package.json',
    );

    if (fs.existsSync(candidate)) return candidate;

    const parent = path.dirname(directory);

    if (parent === directory) return undefined;

    directory = parent;
  }
};

/**
 * Loads the manifest from the core installed in the project at `cwd`, so the
 * answer describes the version the project actually builds against.
 */
export const loadManifest = (cwd: string): Manifest => {
  const corePackagePath = findCorePackage(cwd);

  if (!corePackagePath) {
    throw new CliError(
      'ERR_CORE_NOT_FOUND',
      `${CORE_PACKAGE} is not installed in ${cwd}. Install it, or pass --cwd <project>.`,
    );
  }

  const manifestDirectory = path.join(
    path.dirname(corePackagePath),
    'dist/manifest',
  );
  const indexPath = path.join(manifestDirectory, 'index.json');

  if (!fs.existsSync(indexPath)) {
    const { version } = readJson<{ version: string }>(corePackagePath);

    throw new CliError(
      'ERR_MANIFEST_NOT_FOUND',
      `${CORE_PACKAGE}@${version} does not ship a component manifest. Upgrade ${CORE_PACKAGE} to a version that includes dist/manifest.`,
    );
  }

  const index = readJson<ManifestIndex>(indexPath);

  if (index.schemaVersion > MANIFEST_SCHEMA_VERSION) {
    throw new CliError(
      'ERR_MANIFEST_NOT_FOUND',
      `${CORE_PACKAGE}@${index.version} ships manifest schema ${index.schemaVersion}, newer than this CLI understands. Upgrade @montage-ui/cli.`,
    );
  }

  return {
    index,
    readComponent: (slug) =>
      readJson<ManifestComponent>(
        path.join(manifestDirectory, 'components', `${slug}.json`),
      ),
    readUtility: (slug) =>
      readJson<ManifestUtility>(
        path.join(manifestDirectory, 'utilities', `${slug}.json`),
      ),
    readTokens: () =>
      readJson<ManifestTokens>(path.join(manifestDirectory, 'tokens.json')),
  };
};
