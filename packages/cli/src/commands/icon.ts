import { CliError } from '../errors';
import { cliCommand } from '../runner';

import type { SearchResult } from '../manifest/search';
import type { ManifestIcon, ManifestIcons } from '../manifest/types';

export type IconMatch = ManifestIcon & {
  /** The line that imports the icon. */
  import: string;
  /** Why the icon matched, e.g. `keyword 삭제`. */
  matched: string;
  score: number;
};

const DEFAULT_LIMIT = 10;
const NOISE = new Set(['icon', 'icons', '아이콘']);

const normalize = (value: string) => value.toLowerCase().replace(/[\s_-]/g, '');

/** `IconArrowLeftThick` → `arrow`, `left`, `thick`. */
const nameWords = (name: string) =>
  name
    .replace(/^Icon/, '')
    .split(/(?=[A-Z])/)
    .map((word) => word.toLowerCase());

const importLine = (manifest: ManifestIcons, name: string) =>
  `import { ${name} } from '${manifest.package}';`;

/**
 * Ranks icons by what they mean. A query word counts most when it is the whole
 * name, then a keyword, then one word of the name, then part of either, then a
 * word in the description. The drawing style (`solid`, `outlined`) narrows a
 * query without deciding it. `IconTrash` and `trash` read the same, so a query
 * written as an export name finds it.
 */
export const searchIcons = (
  manifest: ManifestIcons,
  query: string,
  limit = DEFAULT_LIMIT,
): { matches: Array<IconMatch>; total: number } => {
  const words = query
    .split(/\s+/)
    .map((term) => normalize(term).replace(/^icon(?=.)/, ''))
    .filter(Boolean);
  // "bookmark icon" asks for a bookmark: the word for the thing itself says nothing.
  const meaningful = words.filter((term) => !NOISE.has(term));
  const terms = meaningful.length > 0 ? meaningful : words;
  const matches: Array<IconMatch> = [];

  for (const icon of manifest.icons) {
    const parts = nameWords(icon.name);
    const whole = parts.join('');
    const keywords = icon.keywords.map((keyword) => ({
      keyword,
      compact: normalize(keyword),
    }));
    const description = icon.description?.toLowerCase() ?? '';
    const style = icon.style?.toLowerCase();
    let score = 0;
    let matched = '';
    let matchedTerms = 0;

    for (const term of terms) {
      const award = (points: number, reason: string) => {
        matched ||= reason;
        score += points;
        matchedTerms++;
      };
      const exactKeyword = keywords.find((item) => item.compact === term);
      const partialKeyword = keywords.find((item) =>
        item.compact.includes(term),
      );

      if (whole === term) award(100, 'name');
      else if (exactKeyword) award(80, `keyword ${exactKeyword.keyword}`);
      else if (parts.includes(term)) award(60, 'name');
      else if (whole.includes(term)) award(30, 'name');
      else if (partialKeyword) award(30, `keyword ${partialKeyword.keyword}`);
      else if (style === term) award(5, `style ${icon.style}`);
      else if (description.includes(term)) award(10, 'description');
    }

    // Every word of the query has to say something about the icon.
    if (matchedTerms === terms.length && score > 0) {
      matches.push({
        ...icon,
        import: importLine(manifest, icon.name),
        matched,
        score,
      });
    }
  }

  matches.sort(
    (a, b) =>
      b.score - a.score ||
      a.name.length - b.name.length ||
      a.name.localeCompare(b.name),
  );

  return { matches: matches.slice(0, limit), total: matches.length };
};

export const listIcons = (manifest: ManifestIcons) =>
  manifest.icons.map((icon) => icon.name);

export const renderIconMatches = (
  query: string,
  { matches, total }: { matches: Array<IconMatch>; total: number },
) => {
  if (matches.length === 0) {
    return `No icon matches "${query}". Try another word, or list every name with: ${cliCommand('icon --list')}`;
  }

  const lines = matches.map((match) =>
    [
      `${match.name}${match.style ? ` [${match.style}]` : ''} — matched ${match.matched}`,
      match.description && `  ${match.description}`,
      `  ${match.import}`,
    ]
      .filter(Boolean)
      .join('\n'),
  );

  if (total > matches.length) {
    lines.push(
      `${total - matches.length} more match. Add a word to narrow it.`,
    );
  }

  return lines.join('\n');
};

export const renderIconList = (manifest: ManifestIcons) =>
  `${manifest.package} ${manifest.version}, ${manifest.icons.length} icons\n\n${listIcons(manifest).join('\n')}\n\nFind one by meaning: ${cliCommand('icon <words>')}`;

export const requireIconQuery = (args: Array<string>) => {
  if (args.length === 0) {
    throw new CliError(
      'ERR_USAGE',
      `icon needs words to search for, or --list: ${cliCommand('icon <words>')}`,
    );
  }

  return args.join(' ');
};

/** How many icons a general search shows: it is for finding the kind of thing, not for browsing icons. */
const SEARCH_ICON_LIMIT = 3;

/** Icons as results of the general `search`, each pointing at the icon command. */
export const iconSearchResults = (
  manifest: ManifestIcons,
  query: string,
): Array<SearchResult> =>
  searchIcons(manifest, query, SEARCH_ICON_LIMIT).matches.map((match) => ({
    kind: 'icon',
    command: `montage icon ${match.name}`,
    name: match.name,
    slug: match.name,
    category: 'icon',
    ...(match.description && { description: match.description }),
    matched: match.matched,
    score: match.score,
  }));
