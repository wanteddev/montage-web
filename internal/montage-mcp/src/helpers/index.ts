import { darkOriginTheme, lightOriginTheme, theme } from '@montage-ui/theme';
import semver from 'semver';

import icons from '../../../../docs/generated/icons.json';
import readme from '../../../../packages/core/README.md';
import { DOCS_BASE_URL } from '../constants';
import manifestData from '../generated/manifest.json';

import type { Manifest } from '@montage-ui/cli';

const iconNames = icons.map(({ name }) => name);

export const getDocsBaseUrl = (version: string) => {
  const parsedVersion = semver.parse(version);

  if (!parsedVersion) {
    return DOCS_BASE_URL;
  }

  if (parsedVersion.compare('3.2.0') < 0) {
    return `${DOCS_BASE_URL}/3.2.x`;
  }

  return `${DOCS_BASE_URL}/${parsedVersion.major}.${parsedVersion.minor}.x`;
};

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
};

export const listIcons = () => iconNames;

export const listTokens = () => {
  return Object.entries(theme.light).map(([name, value]) => {
    if (name === 'atomic') {
      return `<token name="${name}" value="${JSON.stringify(value)}" resolvedValue="${JSON.stringify(lightOriginTheme.atomic)}" />`;
    }

    if (name === 'semantic') {
      return `<token name="${name}" value="${JSON.stringify(value)}" lightResolvedValue="${JSON.stringify(lightOriginTheme.semantic)}" darkResolvedValue="${JSON.stringify(darkOriginTheme.semantic)}" />`;
    }

    return `<token name="${name}" value="${JSON.stringify(value)}" />`;
  });
};

export const getGettingStarted = () => {
  return readme;
};
