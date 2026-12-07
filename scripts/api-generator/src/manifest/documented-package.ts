import fs from 'node:fs';
import path from 'node:path';

import { MANIFEST_SCHEMA_VERSION } from '../../../../packages/cli/src/manifest/types';
import { Parser } from '../parser';

import { findJsDoc, parseComponentDoc } from './component-doc';

import type { ManifestDocumentedComponent } from '../../../../packages/cli/src/manifest/types';

const root = path.join(process.cwd(), '../..');

const kebabCase = (value: string) =>
  value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/**
 * Writes the manifest of a small package whose components are documented in
 * their own JSDoc: `index.json` lists them under `collection`, and
 * `<collection>/<slug>.json` holds each one's props, guidelines and examples.
 */
export const writeDocumentedPackageManifest = (
  packageFolder: string,
  collection: string,
) => {
  const packageDirectory = path.join(root, 'packages', packageFolder);
  const componentsDirectory = path.join(packageDirectory, 'src/components');
  const parser = new Parser(path.join(packageDirectory, 'tsconfig.json'));

  // Each component is exported from its own folder and again from the
  // barrels; the folder's file is the one that holds the JSDoc.
  const components = parser
    .parse(
      parser.getExportedItems().filter((item) =>
        path
          .relative(componentsDirectory, item.filePath)
          // `path.relative` answers with backslashes on Windows.
          .replaceAll(path.sep, '/')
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

  const items = components.map((component): ManifestDocumentedComponent => {
    const jsdoc = findJsDoc(
      fs.readFileSync(component.filePath, 'utf-8'),
      component.name,
    );
    const doc = jsdoc ? parseComponentDoc(jsdoc) : undefined;

    // These components come with rules for using them, so one without them
    // stops the build rather than ship with nothing to say.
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

  if (items.length === 0) {
    throw new Error(`No component found under ${componentsDirectory}.`);
  }

  const outputDirectory = path.join(packageDirectory, 'dist/manifest');

  fs.rmSync(outputDirectory, { recursive: true, force: true });
  fs.mkdirSync(path.join(outputDirectory, collection), { recursive: true });
  fs.writeFileSync(
    path.join(outputDirectory, 'index.json'),
    JSON.stringify({
      schemaVersion: MANIFEST_SCHEMA_VERSION,
      version,
      package: name,
      [collection]: items.map((item) => ({
        name: item.name,
        slug: item.slug,
        description: item.description,
      })),
    }),
  );

  for (const item of items) {
    fs.writeFileSync(
      path.join(outputDirectory, collection, `${item.slug}.json`),
      JSON.stringify(item),
    );
  }

  console.log(
    `${packageFolder} manifest: ${items.length} ${collection} → ${path.relative(root, outputDirectory)}`,
  );
};
