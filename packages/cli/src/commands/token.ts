import { CliError } from '../errors';
import { hexValue } from '../manifest/search';
import { bareCommand } from '../runner';

import type { Manifest } from '../manifest/load';
import type {
  ManifestTokenGroup,
  ManifestTokenGroupEntry,
} from '../manifest/types';
import type { CommandFormat } from '../runner';

/**
 * How to apply a token. It is the same for every token, so it is written once
 * here rather than repeated per value.
 */
export const TOKEN_USAGE = `Use a token, never the raw value it resolves to. A semantic color follows the light and dark theme; a hex value does not.

- In \`sx\`, read it from the theme the callback receives:
  <Box sx={(theme) => ({ color: theme.semantic.foreground.neutral.primary })} />
- In a style file, the same theme argument:
  export const titleStyle = (theme: Theme) => css\`color: \${theme.semantic.foreground.neutral.primary};\`
- Where there is no theme object (plain CSS, CSS modules, inline SVG), use the CSS variable:
  color: var(--semantic-foreground-neutral-primary);
- A prop typed \`ThemeColorsToken\` takes the path as a string:
  <Typography color="semantic.foreground.neutral.secondary" />

Choose semantic before atomic: semantic names the role, atomic is the palette behind it. Reach for atomic only when no semantic role fits.
Spacing is written directly in px (gap="12px"); the spacing scale is not for product code.`;

export const listTokenGroups = (manifest: Manifest) =>
  manifest.index.tokens ?? [];

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[\s_-]+/g, '.')
    .replace(/^\.+|\.+$/g, '');

/** `foreground.neutral` means `semantic.foreground.neutral`: the root can be left out. */
const matches = (path: string, query: string) => {
  const target = normalize(query);
  const candidates = [path.toLowerCase()];
  const [, ...withoutRoot] = path.toLowerCase().split('.');

  if (withoutRoot.length > 0) candidates.push(withoutRoot.join('.'));

  return candidates.some(
    (candidate) => candidate === target || candidate.startsWith(`${target}.`),
  );
};

/**
 * Where to look after a path matched nothing: the groups naming its last
 * segment, or else what does exist under the longest part of it that is real.
 * `semantic.fill` has no group, so it answers with what `semantic` holds.
 */
const suggestGroups = (paths: Array<string>, target: string) => {
  const segments = target.split('.');
  const last = segments.at(-1) ?? target;
  const containing = paths.filter((path) => path.toLowerCase().includes(last));

  if (containing.length > 0) return containing.slice(0, 8);

  for (let depth = segments.length - 1; depth >= 0; depth -= 1) {
    const prefix = segments.slice(0, depth);
    const children = new Set<string>();

    for (const path of paths) {
      const parts = path.split('.');
      const lower = parts.map((part) => part.toLowerCase());
      // The root can be left out of a path, so `foreground` is tried one in.
      const offset = [0, 1].find((start) =>
        prefix.every((segment, index) => lower[start + index] === segment),
      );

      if (offset === undefined || (offset === 1 && depth === 0)) continue;

      children.add(parts.slice(0, offset + depth + 1).join('.'));
    }

    if (children.size > 0) return Array.from(children).slice(0, 8);
  }

  return [];
};

export type TokenAnswer = {
  query: string;
  groups: Array<ManifestTokenGroup>;
};

/** Groups under a path, or the one group holding a token asked for by its full path. */
export const getTokens = (manifest: Manifest, query: string): TokenAnswer => {
  const { groups } = manifest.readTokens();
  const matched = groups.filter((group) => matches(group.path, query));

  if (matched.length > 0) return { query, groups: matched };

  const target = normalize(query);
  const owner = groups
    .map((group) => ({
      ...group,
      tokens: group.tokens.filter(
        (token) =>
          token.path.toLowerCase() === target ||
          token.path.toLowerCase().endsWith(`.${target}`) ||
          token.cssVariable === query,
      ),
    }))
    .filter((group) => group.tokens.length > 0);

  if (owner.length > 0) return { query, groups: owner };

  const hex = hexValue(query);

  if (hex) {
    const valued = groups
      .map((group) => ({
        ...group,
        tokens: group.tokens.filter(
          (token) =>
            token.light.toLowerCase() === hex ||
            token.dark?.toLowerCase() === hex,
        ),
      }))
      .filter((group) => group.tokens.length > 0)
      // The role before the palette step behind it.
      .sort(
        (a, b) =>
          Number(b.path.startsWith('semantic.')) -
          Number(a.path.startsWith('semantic.')),
      );

    if (valued.length > 0) return { query, groups: valued };
  }

  throw new CliError(
    'ERR_UNKNOWN_TOKEN',
    `No token or token group matches "${query}" in ${manifest.index.package}@${manifest.index.version}.`,
    suggestGroups(
      groups.map((group) => group.path),
      target,
    ),
  );
};

const renderGroup = (group: ManifestTokenGroup) =>
  [
    `${group.path}${group.title ? ` — ${group.title}` : ''}`,
    group.description,
    ...group.tokens.map((token) =>
      [
        `  ${token.path}`,
        token.cssVariable && `var(${token.cssVariable})`,
        token.dark === undefined
          ? token.light
          : `light ${token.light}  dark ${token.dark}`,
      ]
        .filter(Boolean)
        .join('  '),
    ),
  ]
    .filter(Boolean)
    .join('\n');

export const renderTokens = ({ groups }: TokenAnswer) =>
  groups.map(renderGroup).join('\n\n');

const summarize = (entries: Array<ManifestTokenGroupEntry>) => {
  const roots = new Map<string, number>();

  for (const entry of entries) {
    const root = entry.path.split('.')[0]!;

    roots.set(root, (roots.get(root) ?? 0) + entry.count);
  }

  return Array.from(roots.entries())
    .map(([root, count]) => `${root} (${count})`)
    .join(', ');
};

/** The usage guide plus where every group is, without the values themselves. */
export const renderTokenOverview = (
  entries: Array<ManifestTokenGroupEntry>,
  command: CommandFormat = bareCommand,
) => {
  const semantic = entries.filter((entry) => entry.description);
  const others = entries.filter((entry) => !entry.description);

  return [
    TOKEN_USAGE,
    `Semantic colors — values: ${command('token <path>')}\n${semantic
      .map((entry) => `  ${entry.path} — ${entry.description}`)
      .join('\n')}`,
    `Other tokens — values: ${command('token <name>')}, e.g. ${command('token atomic.blue')}\n  ${summarize(others)}`,
  ].join('\n\n');
};
