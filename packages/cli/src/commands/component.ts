import { CliError } from '../errors';
import {
  findComponent,
  findUtility,
  suggestComponents,
} from '../manifest/search';
import { bareCommand } from '../runner';

import {
  briefSections,
  renderSectionTitles,
  renderSections,
  selectSections,
} from './sections';

import type { Manifest } from '../manifest/load';
import type {
  ManifestComponent,
  ManifestExport,
  ManifestGuide,
  ManifestIndexEntry,
  ManifestProp,
} from '../manifest/types';
import type { CommandFormat } from '../runner';

export type Detail = 'brief' | 'full';

const BREAKPOINTS = new Set(['xs', 'sm', 'md', 'lg', 'xl']);
const UNCATEGORIZED = 'other';

export const listComponents = (manifest: Manifest, category?: string) => {
  const components = manifest.index.components.filter(
    (entry) => !category || (entry.category ?? UNCATEGORIZED) === category,
  );

  if (category && components.length === 0) {
    const categories = Array.from(
      new Set(
        manifest.index.components.map(
          (entry) => entry.category ?? UNCATEGORIZED,
        ),
      ),
    );

    throw new CliError('ERR_USAGE', `No category "${category}".`, categories);
  }

  return components;
};

export const renderComponentList = (components: Array<ManifestIndexEntry>) => {
  const groups = new Map<string, Array<ManifestIndexEntry>>();

  for (const entry of components) {
    const category = entry.category ?? UNCATEGORIZED;

    groups.set(category, [...(groups.get(category) ?? []), entry]);
  }

  return Array.from(groups.entries())
    .sort(
      ([a], [b]) =>
        Number(a === UNCATEGORIZED) - Number(b === UNCATEGORIZED) ||
        a.localeCompare(b),
    )
    .map(
      ([category, entries]) =>
        `${category}\n${entries
          .map((entry) => {
            const subComponents = entry.exports.length - 1;

            return `  ${entry.name}${subComponents > 0 ? ` (+${subComponents})` : ''}`;
          })
          .join('\n')}`,
    )
    .join('\n\n');
};

export type ComponentAnswer = {
  /** The exports that were asked for; a sub-component resolves to its owner. */
  requested: Array<string>;
  component: ManifestComponent;
};

/** Names that resolve to the same component share one answer. */
export const getComponents = (
  manifest: Manifest,
  names: Array<string>,
  command: CommandFormat = bareCommand,
): Array<ComponentAnswer> => {
  const answers = new Map<string, ComponentAnswer>();

  for (const name of names) {
    const found = findComponent(manifest, name);

    if (!found) {
      const utility = findUtility(manifest, name);

      throw new CliError(
        'ERR_UNKNOWN_COMPONENT',
        utility
          ? `"${name}" is a ${utility.kind}, not a component. Run: ${command(`utility ${utility.name}`)}`
          : `No component "${name}" in ${manifest.index.package}@${manifest.index.version}.`,
        utility ? [] : suggestComponents(manifest, name),
      );
    }

    const answer = answers.get(found.entry.slug) ?? {
      requested: [],
      component: manifest.readComponent(found.entry.slug),
    };

    if (!answer.requested.includes(found.exportName)) {
      answer.requested.push(found.exportName);
    }

    answers.set(found.entry.slug, answer);
  }

  return Array.from(answers.values());
};

const renderProp = (prop: ManifestProp) =>
  [
    `  ${prop.name}${prop.required ? ' (required)' : ''}: ${prop.type}`,
    prop.defaultValue && ` = ${prop.defaultValue}`,
    prop.description && ` — ${prop.description.replace(/\s*\n\s*/g, ' ')}`,
  ]
    .filter(Boolean)
    .join('');

const renderExport = (item: ManifestExport) => {
  const props = item.props.filter((prop) => !BREAKPOINTS.has(prop.name));
  const responsive = item.props.filter((prop) => BREAKPOINTS.has(prop.name));
  const overridable = Array.from(
    (responsive[0]?.type.match(/Pick<[^,]+,\s*([^>]+)>/)?.[1] ?? '').matchAll(
      /"([^"]+)"/g,
    ),
    (match) => match[1],
  );

  return [
    `${item.name} props`,
    ...(props.length > 0 ? props.map(renderProp) : ['  (none of its own)']),
    responsive.length > 0 &&
      `  ${responsive.map((prop) => prop.name).join(' | ')}: responsive override per breakpoint${
        overridable.length > 0 ? ` of ${overridable.join(', ')}` : ''
      }, e.g. sm={{ … }}`,
  ]
    .filter(Boolean)
    .join('\n');
};

const renderGuide = (guide: ManifestGuide, detail: Detail) => {
  const lines = [`Guide: ${guide.title} (${guide.path})`];

  if (detail === 'brief') {
    const example = guide.sections.find((section) => section.examples[0])
      ?.examples[0];

    lines.push(`Sections: ${renderSectionTitles(guide.sections)}`);

    if (example) lines.push('Example', '```tsx', example, '```');

    return lines.join('\n');
  }

  lines.push('', renderSections(guide.sections));

  return lines.join('\n');
};

export const renderComponent = (
  { requested, component }: ComponentAnswer,
  version: string,
  detail: Detail,
  section?: string,
  command: CommandFormat = bareCommand,
) => {
  const names = component.exports.map((item) => item.name);
  const header = `${component.name} — ${component.package}@${version}${component.category ? ` [${component.category}]` : ''}`;

  if (section) {
    return [
      header,
      `import { ${names.join(', ')} } from '${component.package}';`,
      renderSections(
        selectSections(
          component.guides.flatMap((guide) => guide.sections),
          section,
          component.name,
        ),
      ),
    ].join('\n\n');
  }

  const shownExports =
    detail === 'full'
      ? component.exports
      : component.exports.filter((item) => requested.includes(item.name));
  const hiddenExports = names.filter(
    (name) => !shownExports.some((item) => item.name === name),
  );

  return [
    header,
    component.description,
    `import { ${names.join(', ')} } from '${component.package}';`,
    ...shownExports.map(renderExport),
    hiddenExports.length > 0 &&
      `Also exports: ${hiddenExports.join(', ')} — props with --detail full, or ${command('component <Name>')}`,
    ...component.guides.map((guide) => renderGuide(guide, detail)),
    detail === 'brief' &&
      component.guides.length > 0 &&
      'More: --section <title> prints one section, --detail full prints all.',
  ]
    .filter(Boolean)
    .join('\n\n');
};

/**
 * The answer cut down to what the options ask for, so structured output
 * carries what the text shows: one section, the brief view, or everything.
 */
export const selectComponent = (
  { requested, component }: ComponentAnswer,
  detail: Detail,
  section?: string,
): ComponentAnswer => {
  if (section) {
    const selected = new Set(
      selectSections(
        component.guides.flatMap((guide) => guide.sections),
        section,
        component.name,
      ),
    );

    return {
      requested,
      component: {
        ...component,
        exports: [],
        guides: component.guides
          .map((guide) => ({
            ...guide,
            sections: guide.sections.filter((item) => selected.has(item)),
          }))
          .filter((guide) => guide.sections.length > 0),
      },
    };
  }

  if (detail === 'full') return { requested, component };

  return {
    requested,
    component: {
      ...component,
      exports: component.exports.filter((item) =>
        requested.includes(item.name),
      ),
      guides: component.guides.map((guide) => ({
        ...guide,
        sections: briefSections(guide.sections),
      })),
    },
  };
};
