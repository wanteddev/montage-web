import fs from 'node:fs';
import path from 'node:path';

import {
  darkOriginTheme,
  lightOriginTheme,
} from '../../../../packages/theme/src';

import type {
  ManifestToken,
  ManifestTokenGroup,
} from '../../../../packages/cli/src/manifest/types';

type GroupGuide = { path: string; title: string; description: string };

/** Token roots that `@montage-ui/core` publishes as CSS variables. */
const CSS_VARIABLE_ROOTS = new Set([
  'atomic',
  'semantic',
  'primitive',
  'opacity',
  'spacing',
  'radius',
  'dimension',
  'typography',
  'zIndex',
]);
const COLOR_ROOTS = new Set(['atomic', 'semantic']);
// Raw CSS for one platform, not a value to look up.
const SKIPPED = new Set(['semantic.platform']);

const flatten = (
  value: unknown,
  prefix: Array<string>,
  leaves: Map<string, string>,
) => {
  if (SKIPPED.has(prefix.join('.'))) return;

  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, [...prefix, key], leaves);
    }

    return;
  }

  leaves.set(prefix.join('.'), String(value));
};

/** Mirrors how core's build names variables: segments joined by `-`, a dot inside a key becomes `_`. */
const toCssVariable = (segments: Array<string>) =>
  `--${segments.map((segment) => segment.replace(/\./g, '_')).join('-')}`;

/**
 * Every theme value, grouped by its parent path, with the light and dark
 * values resolved. Semantic color groups carry the usage text the docs show.
 */
export const buildTokenGroups = (
  docsDirectory: string,
): Array<ManifestTokenGroup> => {
  const guides = new Map(
    (
      JSON.parse(
        fs.readFileSync(
          path.join(docsDirectory, 'data/foundations/semantic-colors.json'),
          'utf-8',
        ),
      ) as Array<GroupGuide>
    ).map((guide) => [`semantic.${guide.path}`, guide]),
  );
  const groups = new Map<string, ManifestTokenGroup>();
  const dark = new Map<string, string>();

  flatten(darkOriginTheme, [], dark);

  const collect = (value: unknown, segments: Array<string>) => {
    if (SKIPPED.has(segments.join('.'))) return;

    if (value !== null && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        collect(child, [...segments, key]);
      }

      return;
    }

    const tokenPath = segments.join('.');
    const groupPath = segments.slice(0, -1).join('.');
    const root = segments[0]!;
    const guide = guides.get(groupPath);
    const group = groups.get(groupPath) ?? {
      path: groupPath,
      kind: COLOR_ROOTS.has(root) ? ('color' as const) : ('scale' as const),
      ...(guide && { title: guide.title, description: guide.description }),
      tokens: [],
    };
    const light = String(value);
    const token: ManifestToken = {
      path: tokenPath,
      ...(CSS_VARIABLE_ROOTS.has(root) && {
        cssVariable: toCssVariable(segments),
      }),
      light,
      // Only semantic values differ by theme; repeating the rest says nothing.
      ...(dark.get(tokenPath) !== light && { dark: dark.get(tokenPath) }),
    };

    group.tokens.push(token);
    groups.set(groupPath, group);
  };

  collect(lightOriginTheme, []);

  for (const groupPath of guides.keys()) {
    if (!groups.has(groupPath)) {
      throw new Error(
        `semantic-colors.json describes "${groupPath}", which the theme does not define.`,
      );
    }
  }

  return Array.from(groups.values());
};
