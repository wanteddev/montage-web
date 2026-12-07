import { CliError } from '../errors';
import { findUtility, suggestUtilities } from '../manifest/search';

import {
  briefSections,
  renderSectionTitles,
  renderSections,
  selectSections,
} from './sections';

import type { Manifest } from '../manifest/load';
import type { ManifestUtility, ManifestUtilityEntry } from '../manifest/types';
import type { Detail } from './component';

export const listUtilities = (manifest: Manifest) =>
  manifest.index.utilities ?? [];

export const renderUtilityList = (utilities: Array<ManifestUtilityEntry>) =>
  (['hook', 'utility'] as const)
    .map((kind) => {
      const entries = utilities.filter((entry) => entry.kind === kind);

      return (
        entries.length > 0 &&
        `${kind === 'hook' ? 'hooks' : 'utilities'}\n${entries
          .map((entry) => {
            const others = entry.names.filter((name) => name !== entry.name);

            return `  ${entry.name}${others.length > 0 ? ` (${others.join(', ')})` : ''}`;
          })
          .join('\n')}`
      );
    })
    .filter(Boolean)
    .join('\n\n');

export const getUtility = (manifest: Manifest, name: string) => {
  const entry = findUtility(manifest, name);

  if (!entry) {
    throw new CliError(
      'ERR_UNKNOWN_UTILITY',
      `No hook or utility "${name}" in ${manifest.index.package}@${manifest.index.version}.`,
      suggestUtilities(manifest, name),
    );
  }

  return manifest.readUtility(entry.slug);
};

export const renderUtility = (
  utility: ManifestUtility,
  version: string,
  detail: Detail,
  section?: string,
) => {
  const header = `${utility.name} — ${utility.package}@${version} [${utility.kind}]`;

  if (section) {
    return [
      header,
      renderSections(selectSections(utility.sections, section, utility.name)),
    ].join('\n\n');
  }

  const example = utility.sections.find((item) => item.examples[0])
    ?.examples[0];

  return [
    header,
    utility.description,
    `Guide: ${utility.path}`,
    ...(detail === 'full'
      ? [renderSections(utility.sections)]
      : [
          `Sections: ${renderSectionTitles(utility.sections)}`,
          example && ['Example', '```tsx', example, '```'].join('\n'),
          'More: --section <title> prints one section, --detail full prints all.',
        ]),
  ]
    .filter(Boolean)
    .join('\n\n');
};

/** The utility cut down to what the options ask for, as `selectComponent` does. */
export const selectUtility = (
  utility: ManifestUtility,
  detail: Detail,
  section?: string,
): ManifestUtility => {
  if (section) {
    return {
      ...utility,
      sections: selectSections(utility.sections, section, utility.name),
    };
  }

  return detail === 'full'
    ? utility
    : { ...utility, sections: briefSections(utility.sections) };
};
