import fs from 'node:fs';
import path from 'node:path';

import { MANIFEST_SCHEMA_VERSION } from '../../../../packages/cli/src/manifest/types';
import { Parser } from '../parser';

import { findJsDoc, parseBrandDoc } from './brand-doc';

import type {
  ManifestBrandAsset,
  ManifestBrandIndex,
} from '../../../../packages/cli/src/manifest/types';

const root = path.join(process.cwd(), '../..');
const packageDirectory = path.join(root, 'packages/brand');
const componentsDirectory = path.join(packageDirectory, 'src/components');

const parser = new Parser(path.join(packageDirectory, 'tsconfig.json'));

// Each component is exported from its own folder and again from the barrels;
// the folder's file is the one that holds the JSDoc.
const components = parser
  .parse(
    parser
      .getExportedItems()
      .filter((item) =>
        path
          .relative(componentsDirectory, item.filePath)
          .match(/^[^./][^/]*\/index\.tsx$/),
      ),
  )
  .filter(
    (component, index, all) =>
      all.findIndex((other) => other.name === component.name) === index,
  );

const { name, version } = JSON.parse(
  fs.readFileSync(path.join(packageDirectory, 'package.json'), 'utf-8'),
) as { name: string; version: string };

const kebabCase = (value: string) =>
  value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const assets = components.map((component): ManifestBrandAsset => {
  const jsdoc = findJsDoc(
    fs.readFileSync(component.filePath, 'utf-8'),
    component.name,
  );
  const doc = jsdoc ? parseBrandDoc(jsdoc) : undefined;

  // A brand mark comes with rules for using it, so one without them stops
  // the build rather than ship with nothing to say.
  if (!doc?.description || doc.guidelines.length === 0) {
    throw new Error(
      `${component.name} in ${name} needs a JSDoc with a description and @remarks guidelines (${path.relative(root, component.filePath)}).`,
    );
  }

  return {
    schemaVersion: MANIFEST_SCHEMA_VERSION,
    name: component.name,
    slug: kebabCase(component.name),
    ...doc,
    props: component.props.map((prop) => ({
      name: prop.name,
      type: prop.type,
      required: !prop.isOptional,
      ...(prop.description && { description: prop.description }),
      ...(prop.defaultValue && { defaultValue: prop.defaultValue }),
    })),
  };
});

if (assets.length === 0) {
  throw new Error(`No brand asset found under ${componentsDirectory}.`);
}

const index: ManifestBrandIndex = {
  schemaVersion: MANIFEST_SCHEMA_VERSION,
  version,
  package: name,
  assets: assets.map((asset) => ({
    name: asset.name,
    slug: asset.slug,
    description: asset.description,
  })),
};
const outputDirectory = path.join(packageDirectory, 'dist/manifest');

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(path.join(outputDirectory, 'assets'), { recursive: true });
fs.writeFileSync(
  path.join(outputDirectory, 'index.json'),
  JSON.stringify(index),
);

for (const asset of assets) {
  fs.writeFileSync(
    path.join(outputDirectory, 'assets', `${asset.slug}.json`),
    JSON.stringify(asset),
  );
}

console.log(`brand manifest: ${assets.length} assets → ${outputDirectory}`);
