import type { SearchResult } from '../manifest/search';
import type {
  ManifestBrand,
  ManifestDocumentedComponent,
  ManifestDummy,
} from '../manifest/types';

const renderDocumented = (item: ManifestDocumentedComponent) =>
  [
    item.name,
    item.description,
    item.props.length > 0 &&
      `Props\n${item.props
        .map(
          (prop) =>
            `  ${prop.name}${prop.required ? ' (required)' : ''}: ${prop.type}${prop.defaultValue ? ` = ${prop.defaultValue}` : ''}${prop.description ? ` — ${prop.description}` : ''}`,
        )
        .join('\n')}`,
    `Guidelines\n${item.guidelines.map((line) => `  - ${line}`).join('\n')}`,
    ...item.examples.map((example) => `\`\`\`tsx\n${example}\n\`\`\``),
  ]
    .filter(Boolean)
    .join('\n\n');

const renderPackage = (
  manifest: { package: string; version: string },
  items: Array<ManifestDocumentedComponent>,
) =>
  `${manifest.package} ${manifest.version}\n\n${items
    .map(renderDocumented)
    .join('\n\n---\n\n')}`;

/** Every brand asset in full: there are few, and each comes with rules that must be read. */
export const renderBrand = (manifest: ManifestBrand) =>
  renderPackage(manifest, manifest.assets);

/** Every placeholder layout component in full, for the same reason. */
export const renderDummy = (manifest: ManifestDummy) =>
  renderPackage(manifest, manifest.components);

/** A name match, or a word of the description, as results of the general `search`. */
const searchDocumented = (
  items: Array<ManifestDocumentedComponent>,
  query: string,
  kind: 'brand' | 'dummy',
): Array<SearchResult> => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  return items.flatMap((item) => {
    const name = item.name.toLowerCase();
    // Split on anything that is not a letter or digit of any script, so Korean words stay whole.
    const words = item.description.toLowerCase().split(/[^\p{L}\p{N}]+/u);
    let score = 0;
    let matched = '';

    for (const term of terms) {
      if (name.includes(term)) {
        matched ||= 'name';
        score += 90;
      } else if (words.includes(term)) {
        matched ||= 'description';
        score += 30;
      }
    }

    return score > 0
      ? [
          {
            kind,
            command: `montage ${kind}`,
            name: item.name,
            slug: item.slug,
            category: kind,
            description: item.description,
            matched,
            score,
          },
        ]
      : [];
  });
};

export const brandSearchResults = (manifest: ManifestBrand, query: string) =>
  searchDocumented(manifest.assets, query, 'brand');

export const dummySearchResults = (manifest: ManifestDummy, query: string) =>
  searchDocumented(manifest.components, query, 'dummy');
