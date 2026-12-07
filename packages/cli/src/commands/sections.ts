import { CliError } from '../errors';

import type { ManifestSection } from '../manifest/types';

const normalize = (value: string) => value.toLowerCase().replace(/\s+/g, ' ');

/**
 * Sections whose title contains `query`, each with the deeper sections that
 * follow it, so asking for "Sizes" also returns its "Large" and "Medium".
 */
export const selectSections = (
  sections: Array<ManifestSection>,
  query: string,
  owner: string,
) => {
  const target = normalize(query);
  const selected = new Set<ManifestSection>();

  sections.forEach((section, index) => {
    if (!section.title || !normalize(section.title).includes(target)) return;

    selected.add(section);

    for (const next of sections.slice(index + 1)) {
      if (next.level <= section.level) break;

      selected.add(next);
    }
  });

  if (selected.size === 0) {
    throw new CliError(
      'ERR_UNKNOWN_SECTION',
      `${owner} has no guide section matching "${query}".`,
      Array.from(
        new Set(sections.map((section) => section.title).filter(Boolean)),
      ),
    );
  }

  return sections.filter((section) => selected.has(section));
};

export const renderSections = (sections: Array<ManifestSection>) =>
  sections
    .flatMap((section) => [
      section.title && `\n${'#'.repeat(section.level)} ${section.title}`,
      section.text,
      ...section.examples.flatMap((example) => ['```tsx', example, '```']),
    ])
    .filter(Boolean)
    .join('\n')
    .trim();

export const renderSectionTitles = (sections: Array<ManifestSection>) =>
  sections
    .map((section) => section.title)
    .filter(Boolean)
    .join(' · ');

/**
 * What the brief view carries of a guide: every title, and the first example.
 * The text and the other examples are read with `--section` or `--detail full`.
 */
export const briefSections = (
  sections: Array<ManifestSection>,
): Array<ManifestSection> => {
  const first = sections.find((section) => section.examples[0]);

  return sections.map((section) => ({
    title: section.title,
    level: section.level,
    text: '',
    examples: section === first ? [section.examples[0]!] : [],
  }));
};
