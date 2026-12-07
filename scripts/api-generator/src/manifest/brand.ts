import fs from 'node:fs';
import path from 'node:path';

import { MANIFEST_SCHEMA_VERSION } from '../../../../packages/cli/src/manifest/types';
import { Parser } from '../parser';

import type {
  ManifestBrand,
  ManifestBrandAsset,
} from '../../../../packages/cli/src/manifest/types';

const root = path.join(process.cwd(), '../..');
const packageDirectory = path.join(root, 'packages/brand');

type AssetGuide = Omit<ManifestBrandAsset, 'props'>;

const guides = JSON.parse(
  fs.readFileSync(
    path.join(root, 'docs/data/foundations/brand-assets.json'),
    'utf-8',
  ),
) as Array<AssetGuide>;

const parser = new Parser(path.join(packageDirectory, 'tsconfig.json'));
const components = parser.parse(
  parser
    .getExportedItems()
    .filter((item) =>
      item.filePath.startsWith(path.join(packageDirectory, 'src/components/')),
    ),
);
const { name, version } = JSON.parse(
  fs.readFileSync(path.join(packageDirectory, 'package.json'), 'utf-8'),
) as { name: string; version: string };

// The guide is written by hand, so an export it does not cover, or a name it
// gets wrong, has to stop the build rather than ship a manifest with a hole.
const exported = new Set(components.map((component) => component.name));
const guided = new Set(
  guides.filter((guide) => guide.package === name).map((guide) => guide.name),
);
const missing = [...exported].filter((item) => !guided.has(item));
const unknown = [...guided].filter((item) => !exported.has(item));

if (missing.length > 0 || unknown.length > 0) {
  throw new Error(
    `docs/data/foundations/brand-assets.json is out of step with ${name}. Not described: ${missing.join(', ') || 'none'}. Not exported: ${unknown.join(', ') || 'none'}.`,
  );
}

const manifest: ManifestBrand = {
  schemaVersion: MANIFEST_SCHEMA_VERSION,
  version,
  package: name,
  assets: guides.map((guide) => {
    const component = components.find((item) => item.name === guide.name);

    return {
      ...guide,
      ...(guide.package === name &&
        component && {
          props: component.props.map((prop) => ({
            name: prop.name,
            type: prop.type,
            required: !prop.isOptional,
            ...(prop.description && { description: prop.description }),
            ...(prop.defaultValue && { defaultValue: prop.defaultValue }),
          })),
        }),
    };
  }),
};
const outputDirectory = path.join(packageDirectory, 'dist/manifest');

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(
  path.join(outputDirectory, 'brand.json'),
  JSON.stringify(manifest),
);

console.log(
  `brand manifest: ${manifest.assets.length} assets → ${outputDirectory}`,
);
