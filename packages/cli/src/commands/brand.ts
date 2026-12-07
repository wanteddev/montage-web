import type { SearchResult } from '../manifest/search';
import type { ManifestBrand, ManifestBrandAsset } from '../manifest/types';

const renderAsset = (asset: ManifestBrandAsset) =>
  [
    `${asset.name} (${asset.package})`,
    asset.description,
    asset.props &&
      asset.props.length > 0 &&
      `Props\n${asset.props
        .map(
          (prop) =>
            `  ${prop.name}${prop.required ? ' (required)' : ''}: ${prop.type}${prop.defaultValue ? ` = ${prop.defaultValue}` : ''}`,
        )
        .join('\n')}`,
    `Guidelines\n${asset.guidelines.map((line) => `  - ${line}`).join('\n')}`,
    ...asset.examples.map((example) => `\`\`\`tsx\n${example}\n\`\`\``),
  ]
    .filter(Boolean)
    .join('\n\n');

/** Every brand asset in full: there are few, and each comes with rules that must be read. */
export const renderBrand = (manifest: ManifestBrand) =>
  `${manifest.package} ${manifest.version} — official Wanted brand marks\n\n${manifest.assets
    .map(renderAsset)
    .join('\n\n---\n\n')}`;

/** Brand assets as results of the general `search`: a name match, or a word of the description. */
export const brandSearchResults = (
  manifest: ManifestBrand,
  query: string,
): Array<SearchResult> => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  return manifest.assets.flatMap((asset) => {
    const name = asset.name.toLowerCase();
    const description = asset.description.toLowerCase();
    let score = 0;
    let matched = '';

    for (const term of terms) {
      if (name.includes(term)) {
        matched ||= 'name';
        score += 90;
      } else if (description.split(/\W+/).includes(term)) {
        matched ||= 'description';
        score += 30;
      }
    }

    return score > 0
      ? [
          {
            kind: 'brand' as const,
            command: 'montage brand',
            name: asset.name,
            slug: asset.name,
            category: 'brand',
            description: asset.description,
            matched,
            score,
          },
        ]
      : [];
  });
};
