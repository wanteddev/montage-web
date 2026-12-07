import { CliError } from '../errors';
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

  const last = target.split('.').at(-1) ?? target;

  throw new CliError(
    'ERR_UNKNOWN_TOKEN',
    `No token or token group matches "${query}" in ${manifest.index.package}@${manifest.index.version}.`,
    groups
      .map((group) => group.path)
      .filter((path) => path.toLowerCase().includes(last))
      .slice(0, 8),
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
