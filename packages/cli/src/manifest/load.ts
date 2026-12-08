import fs from 'node:fs';
import path from 'node:path';

import { CliError } from '../errors';
import { renderDependents } from '../workspace';

import { MANIFEST_SCHEMA_VERSION } from './types';

import type { ErrorCode } from '../errors';
import type {
  ManifestBrand,
  ManifestBrandIndex,
  ManifestComponent,
  ManifestDocEntry,
  ManifestDocumentedComponent,
  ManifestDummy,
  ManifestDummyIndex,
  ManifestIconDetails,
  ManifestIconIndex,
  ManifestIcons,
  ManifestIndex,
  ManifestTokens,
  ManifestUtility,
} from './types';

const CORE_PACKAGE = '@montage-ui/core';
const ICON_PACKAGE = '@montage-ui/icon';
const BRAND_PACKAGE = '@montage-ui/brand';
const DUMMY_PACKAGE = '@montage-ui/dummy';

/** The one doc every core has: the README it is published with. */
const GETTING_STARTED: ManifestDocEntry = {
  name: 'getting-started',
  description: 'Install and setup steps for a new project',
};

export type Manifest = {
  index: ManifestIndex;
  readComponent: (slug: string) => ManifestComponent;
  readUtility: (slug: string) => ManifestUtility;
  readTokens: () => ManifestTokens;
  /** The guides that are read whole, by topic. */
  docs: Array<ManifestDocEntry>;
  readDoc: (name: string) => string | undefined;
};

const readJson = <T>(filePath: string): T =>
  JSON.parse(fs.readFileSync(filePath, 'utf-8'));

/**
 * Walks up from `cwd` like Node does, but by hand: `require.resolve` also
 * searches NODE_PATH, which package-manager shims point at their own store,
 * so it can answer with a core the project does not depend on.
 */
const findPackage = (cwd: string, packageName: string) => {
  let directory = cwd;

  for (;;) {
    const candidate = path.join(
      directory,
      'node_modules',
      packageName,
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
  const corePackagePath = findPackage(cwd, CORE_PACKAGE);

  if (!corePackagePath) {
    const dependents = renderDependents(cwd, CORE_PACKAGE);

    throw new CliError(
      'ERR_CORE_NOT_FOUND',
      dependents
        ? `${CORE_PACKAGE} is not installed in ${cwd}. These packages below it depend on it. Run again with one of:\n${dependents}`
        : `${CORE_PACKAGE} is not installed in ${cwd}. Install it, or pass --cwd <project>.`,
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
    // A core from before docs were added still has its README.
    docs: index.docs ?? [GETTING_STARTED],
    readDoc: (name) => {
      const candidates = [
        path.join(manifestDirectory, 'docs', `${name}.md`),
        ...(name === GETTING_STARTED.name
          ? [path.join(path.dirname(corePackagePath), 'README.md')]
          : []),
      ];
      const docPath = candidates.find((candidate) => fs.existsSync(candidate));

      return docPath ? fs.readFileSync(docPath, 'utf-8') : undefined;
    },
  };
};

/**
 * Opens the manifest a package other than core ships and returns its index
 * with the directory the detail files sit in. Icons and brand assets are
 * packages of their own, so a project can have core without them.
 */
const openPackageManifest = <
  T extends { schemaVersion: number; version: string },
>(
  cwd: string,
  packageName: string,
  notFound: ErrorCode,
) => {
  const packagePath = findPackage(cwd, packageName);

  if (!packagePath) {
    throw new CliError(
      notFound,
      `${packageName} is not installed in ${cwd}. Install it, or pass --cwd <project>.`,
    );
  }

  const directory = path.join(path.dirname(packagePath), 'dist/manifest');
  const indexPath = path.join(directory, 'index.json');

  if (!fs.existsSync(indexPath)) {
    const { version } = readJson<{ version: string }>(packagePath);

    throw new CliError(
      'ERR_MANIFEST_NOT_FOUND',
      `${packageName}@${version} does not ship a manifest. Upgrade ${packageName} to a version that includes dist/manifest.`,
    );
  }

  const index = readJson<T>(indexPath);

  if (index.schemaVersion > MANIFEST_SCHEMA_VERSION) {
    throw new CliError(
      'ERR_MANIFEST_NOT_FOUND',
      `${packageName}@${index.version} ships manifest schema ${index.schemaVersion}, newer than this CLI understands. Upgrade @montage-ui/cli.`,
    );
  }

  return { index, directory };
};

/** A detail file the index names. One that is missing means a broken install, not a fault of the CLI. */
const readDetail = <T>(
  packageName: string,
  version: string,
  filePath: string,
): T => {
  if (!fs.existsSync(filePath)) {
    throw new CliError(
      'ERR_MANIFEST_NOT_FOUND',
      `${packageName}@${version} lists ${path.basename(filePath)} in its manifest but does not ship it. Reinstall ${packageName}.`,
    );
  }

  return readJson<T>(filePath);
};

export const loadIconManifest = (cwd: string): ManifestIcons => {
  const { index, directory } = openPackageManifest<ManifestIconIndex>(
    cwd,
    ICON_PACKAGE,
    'ERR_ICON_PACKAGE_NOT_FOUND',
  );

  return {
    ...index,
    icons: readDetail<ManifestIconDetails>(
      ICON_PACKAGE,
      index.version,
      path.join(directory, 'icons.json'),
    ).icons,
  };
};

export const loadBrandManifest = (cwd: string): ManifestBrand => {
  const { index, directory } = openPackageManifest<ManifestBrandIndex>(
    cwd,
    BRAND_PACKAGE,
    'ERR_BRAND_PACKAGE_NOT_FOUND',
  );

  return {
    ...index,
    assets: index.assets.map(({ slug }) =>
      readDetail<ManifestDocumentedComponent>(
        BRAND_PACKAGE,
        index.version,
        path.join(directory, 'assets', `${slug}.json`),
      ),
    ),
  };
};

export const loadDummyManifest = (cwd: string): ManifestDummy => {
  const { index, directory } = openPackageManifest<ManifestDummyIndex>(
    cwd,
    DUMMY_PACKAGE,
    'ERR_DUMMY_PACKAGE_NOT_FOUND',
  );

  return {
    ...index,
    components: index.components.map(({ slug }) =>
      readDetail<ManifestDocumentedComponent>(
        DUMMY_PACKAGE,
        index.version,
        path.join(directory, 'components', `${slug}.json`),
      ),
    ),
  };
};
