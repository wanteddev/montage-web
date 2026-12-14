import type { Manifest } from './load';
import type { ManifestIndexEntry, ManifestUtilityEntry } from './types';

export type SearchResult = {
  kind:
    | 'component'
    | 'hook'
    | 'utility'
    | 'token'
    | 'icon'
    | 'brand'
    | 'dummy'
    | 'doc';
  /** The command that prints this result in full. */
  command: string;
  name: string;
  slug: string;
  category?: string;
  description?: string;
  /** Why this component matched, e.g. `export ModalContent` or `prop loading`. */
  matched: string;
  score: number;
};

const normalize = (value: string) => value.toLowerCase().replace(/[\s_-]/g, '');

const HANGUL = /[가-힣]/;

/**
 * A word as typed and, for Korean, without its last one or two syllables.
 * Korean words arrive with a particle or suffix attached ("검색창을", "토글이"),
 * so a word that matches nothing is tried again shorter, for fewer points.
 */
const stems = (term: string): Array<[stem: string, weight: number]> => {
  if (!HANGUL.test(term) || term.length < 3) return [[term, 1]];

  return [
    [term, 1],
    [term.slice(0, -1), 0.6],
    ...(term.length > 3
      ? ([[term.slice(0, -2), 0.4]] as Array<[string, number]>)
      : []),
  ];
};

/**
 * How well one query word matches a list of keywords: the keyword itself,
 * then a keyword that contains the word, then a word that contains a keyword
 * ("자동완성기능" for 자동완성).
 */
const matchKeyword = (
  keywords: Array<string> | undefined,
  term: string,
): { points: number; keyword: string } | undefined => {
  if (!keywords?.length) return undefined;

  const candidates = keywords.map((keyword) => ({
    keyword,
    compact: normalize(keyword),
  }));

  for (const [stem, weight] of stems(normalize(term))) {
    const exact = candidates.find((item) => item.compact === stem);

    if (exact) return { points: 90 * weight, keyword: exact.keyword };

    // Only the word as typed may be a part of a keyword. A shortened one
    // is short enough to sit inside unrelated words ("스크" in 마스크).
    const contains =
      weight === 1
        ? candidates.find((item) => item.compact.includes(stem))
        : undefined;

    if (contains) return { points: 45, keyword: contains.keyword };

    const contained = candidates.find(
      (item) => item.compact.length > 1 && stem.includes(item.compact),
    );

    if (contained) return { points: 40 * weight, keyword: contained.keyword };
  }

  return undefined;
};

/** A keyword of several words ("날짜 선택") that the query spells out in full. */
const matchKeywordPhrase = (
  keywords: Array<string> | undefined,
  query: string,
) =>
  keywords?.find(
    (keyword) =>
      /\s/.test(keyword) && normalize(query).includes(normalize(keyword)),
  );

/** Whether a description has the word, tried shorter for Korean as `stems` does. */
const matchDescription = (description: string | undefined, term: string) => {
  const text = description?.toLowerCase();

  if (!text) return 0;

  return stems(term).find(([stem]) => text.includes(stem))?.[1] ?? 0;
};

/** Finds the component that owns `name`, whether it is the component or one of its exports. */
export const findComponent = (
  manifest: Manifest,
  name: string,
): { entry: ManifestIndexEntry; exportName: string } | undefined => {
  const target = normalize(name);

  for (const entry of manifest.index.components) {
    if (normalize(entry.name) === target || normalize(entry.slug) === target) {
      return { entry, exportName: entry.name };
    }
  }

  for (const entry of manifest.index.components) {
    const exportName = entry.exports.find((item) => normalize(item) === target);

    if (exportName) return { entry, exportName };
  }

  return undefined;
};

export const findUtility = (
  manifest: Manifest,
  name: string,
): ManifestUtilityEntry | undefined => {
  const target = normalize(name);
  const utilities = manifest.index.utilities ?? [];

  return (
    utilities.find(
      (entry) =>
        normalize(entry.name) === target || normalize(entry.slug) === target,
    ) ??
    utilities.find((entry) =>
      entry.names.some((item) => normalize(item) === target),
    )
  );
};

const levenshtein = (a: string, b: string) => {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);

  for (let i = 1; i <= a.length; i++) {
    const current = [i];

    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j]! + 1,
        current[j - 1]! + 1,
        previous[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }

    previous = current;
  }

  return previous[b.length]!;
};

/**
 * A color written as hex, the way a token's value is stored. The `#` is
 * optional: a shell reads an unquoted one as the start of a comment.
 */
export const hexValue = (text: string) => {
  const match = /^#?([0-9a-f]{6}|[0-9a-f]{8})$/i.exec(text.trim());

  return match ? `#${match[1]!.toLowerCase()}` : undefined;
};

const closest = (candidates: Array<string>, name: string) => {
  const target = normalize(name);

  return candidates
    .map((candidate) => {
      const compact = normalize(candidate);
      const distance =
        compact.includes(target) || target.includes(compact)
          ? 0
          : levenshtein(target, compact);

      return { candidate, distance };
    })
    .filter(({ distance }) => distance <= Math.max(2, target.length / 3))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 5)
    .map(({ candidate }) => candidate);
};

/** Closest export names to a name that matched nothing, for "did you mean". */
export const suggestComponents = (manifest: Manifest, name: string) =>
  closest(
    manifest.index.components.flatMap((entry) => entry.exports),
    name,
  );

export const suggestUtilities = (manifest: Manifest, name: string) =>
  closest(
    (manifest.index.utilities ?? []).flatMap((entry) => entry.names),
    name,
  );

export const searchComponents = (
  manifest: Manifest,
  query: string,
): Array<SearchResult> => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results: Array<SearchResult> = [];

  for (const entry of manifest.index.components) {
    const component = manifest.readComponent(entry.slug);
    let score = 0;
    let matched = '';

    const award = (points: number, reason: string) => {
      if (points > 0 && !matched) matched = reason;
      score += points;
    };

    // The whole query naming a guide ("bottom sheet") outranks one word of it
    // prefixing another component's name ("BottomNavigation").
    const phrase = normalize(query);
    const phraseGuide =
      terms.length > 1 &&
      component.guides.find(
        (item) =>
          normalize(item.slug).includes(phrase) ||
          normalize(item.title).includes(phrase),
      );

    if (phraseGuide) award(80, `guide ${phraseGuide.title}`);

    const keywordPhrase = matchKeywordPhrase(entry.keywords, query);

    if (keywordPhrase) award(90, `keyword ${keywordPhrase}`);

    for (const term of terms) {
      const compact = normalize(term);
      const name = normalize(entry.name);

      if (name === compact) award(100, 'name');
      else if (name.startsWith(compact)) award(60, 'name');
      else if (name.includes(compact)) award(40, 'name');

      const exportName = entry.exports.find(
        (item) => item !== entry.name && normalize(item).includes(compact),
      );

      if (exportName) award(30, `export ${exportName}`);

      if (entry.category?.includes(term))
        award(15, `category ${entry.category}`);
      const keyword = matchKeyword(entry.keywords, term);

      if (keyword) award(keyword.points, `keyword ${keyword.keyword}`);

      award(15 * matchDescription(entry.description, term), 'description');

      const guide = component.guides.find(
        (item) =>
          normalize(item.slug).includes(compact) ||
          item.title.toLowerCase().includes(term),
      );

      if (guide) award(25, `guide ${guide.title}`);

      const section = component.guides
        .flatMap((item) => item.sections)
        .find(
          (item) =>
            item.title.toLowerCase().includes(term) ||
            item.text.toLowerCase().includes(term),
        );

      if (section) award(10, `guide section "${section.title}"`);

      const prop = component.exports
        .flatMap((item) => item.props)
        .find((item) => normalize(item.name) === compact);

      if (prop) award(5, `prop ${prop.name}`);
    }

    if (score > 0) {
      results.push({
        kind: 'component',
        command: `montage component ${entry.name}`,
        name: entry.name,
        slug: entry.slug,
        ...(entry.category && { category: entry.category }),
        ...(entry.description && { description: entry.description }),
        matched,
        score,
      });
    }
  }

  for (const entry of manifest.index.utilities ?? []) {
    const utility = manifest.readUtility(entry.slug);
    let score = 0;
    let matched = '';

    const award = (points: number, reason: string) => {
      if (!matched) matched = reason;
      score += points;
    };

    for (const term of terms) {
      const compact = normalize(term);
      const exact = entry.names.find((item) => normalize(item) === compact);
      const partial = entry.names.find((item) =>
        normalize(item).includes(compact),
      );

      if (exact) award(100, `name ${exact}`);
      else if (partial) award(40, `name ${partial}`);

      const keyword = matchKeyword(entry.keywords, term);

      if (keyword) award(keyword.points, `keyword ${keyword.keyword}`);

      const described = matchDescription(entry.description, term);

      if (described > 0) award(15 * described, 'description');

      const section = utility.sections.find(
        (item) =>
          item.title.toLowerCase().includes(term) ||
          item.text.toLowerCase().includes(term),
      );

      if (section) award(10, `guide section "${section.title}"`);
    }

    if (score > 0) {
      results.push({
        kind: entry.kind,
        command: `montage utility ${entry.name}`,
        name: entry.name,
        slug: entry.slug,
        category: entry.kind,
        ...(entry.description && { description: entry.description }),
        matched,
        score,
      });
    }
  }

  // Only groups with usage text: a search is for a role, not for a palette step.
  for (const entry of manifest.index.tokens ?? []) {
    if (!entry.description) continue;

    const description = entry.description.toLowerCase();
    const segments = entry.path.toLowerCase().split('.');
    let score = 0;
    let matched = '';

    for (const term of terms) {
      if (segments.includes(term)) {
        matched ||= 'name';
        score += 40;
      } else if (description.includes(term)) {
        matched ||= 'description';
        score += 15;
      }
    }

    if (score > 0) {
      results.push({
        kind: 'token',
        command: `montage token ${entry.path}`,
        name: entry.path,
        slug: entry.path,
        category: 'token',
        description: entry.description,
        matched,
        score,
      });
    }
  }

  // A hex value in the query asks which token to write instead of it. The
  // semantic role comes first: the palette step behind it is the last resort.
  const hexes = terms.flatMap((term) => hexValue(term) ?? []);

  // A core from before tokens were added has no token file to read.
  if (hexes.length > 0 && (manifest.index.tokens ?? []).length > 0) {
    for (const group of manifest.readTokens().groups) {
      for (const token of group.tokens) {
        const theme = (['light', 'dark'] as const).find((name) =>
          hexes.includes(token[name]?.toLowerCase() ?? ''),
        );

        if (!theme) continue;

        results.push({
          kind: 'token',
          command: `montage token ${token.path}`,
          name: token.path,
          slug: token.path,
          category: 'token',
          ...(group.description && { description: group.description }),
          matched: `${theme} value ${token[theme]}`,
          // A color copied from a design is its light value far more often.
          score:
            (token.path.startsWith('semantic.') ? 120 : 70) -
            (theme === 'dark' ? 20 : 0),
        });
      }
    }
  }

  return results.sort(
    (a, b) => b.score - a.score || a.name.localeCompare(b.name),
  );
};

/** A guide's text cut at its headings, each part under the title above it. */
const docSections = (text: string) => {
  const sections: Array<{ title: string; text: string }> = [];

  for (const line of text.split('\n')) {
    const title = line.match(/^#{1,6}\s+(.+)$/)?.[1];

    if (title) sections.push({ title, text: '' });
    else if (sections.length > 0) sections.at(-1)!.text += `${line}\n`;
  }

  return sections;
};

/**
 * The guides `montage docs` prints, searched like everything else: by topic
 * name, keyword, description, then a section title, then the text.
 */
export const searchDocs = (
  manifest: Manifest,
  query: string,
): Array<SearchResult> => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results: Array<SearchResult> = [];

  for (const entry of manifest.docs) {
    const sections = docSections(manifest.readDoc(entry.name) ?? '');
    let score = 0;
    let matched = '';

    const award = (points: number, reason: string) => {
      if (points > 0 && !matched) matched = reason;
      score += points;
    };

    const keywordPhrase = matchKeywordPhrase(entry.keywords, query);

    if (keywordPhrase) award(90, `keyword ${keywordPhrase}`);

    for (const term of terms) {
      const compact = normalize(term);
      const name = normalize(entry.name);

      if (name === compact) award(100, 'name');
      else if (name.includes(compact)) award(40, 'name');

      const keyword = matchKeyword(entry.keywords, term);

      if (keyword) award(keyword.points, `keyword ${keyword.keyword}`);

      award(15 * matchDescription(entry.description, term), 'description');

      const titled = sections.find((item) =>
        item.title.toLowerCase().includes(term),
      );
      const mentioned =
        !titled &&
        sections.find((item) => item.text.toLowerCase().includes(term));

      if (titled) award(25, `section "${titled.title}"`);
      else if (mentioned) award(10, `section "${mentioned.title}"`);
    }

    if (score > 0) {
      results.push({
        kind: 'doc',
        command: `montage docs ${entry.name}`,
        name: entry.name,
        slug: entry.name,
        category: 'guide',
        description: entry.description,
        matched,
        score,
      });
    }
  }

  return results.sort(
    (a, b) => b.score - a.score || a.name.localeCompare(b.name),
  );
};
