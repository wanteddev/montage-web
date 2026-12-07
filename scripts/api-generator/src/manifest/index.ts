import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

import { getComponentApi } from '../component-api';

import { parseGuide } from './mdx';

import type {
  ManifestComponent,
  ManifestGuide,
  ManifestIndex,
  ManifestUtility,
  ManifestVariantAxis,
} from '../../../../packages/cli/src/manifest/types';

/**
 * Writes the component manifest into `packages/core/dist/manifest` so it
 * ships inside the core tarball. Props come from the TypeScript source,
 * variants and guides from the web docs.
 */
const SCHEMA_VERSION = 1;
const CORE_PACKAGE = '@montage-ui/core';

const root = path.join(process.cwd(), '../..');
const coreDirectory = path.join(root, 'packages/core');
const componentDocsDirectory = path.join(root, 'docs/data/components');
const utilityDocsDirectory = path.join(
  root,
  'docs/data/utilities/web-utility-components',
);
const utilityFunctionDocsDirectory = path.join(
  root,
  'docs/data/utilities/web-utilities',
);
const outputDirectory = path.join(coreDirectory, 'dist/manifest');

const require = createRequire(import.meta.url);

const pascalCase = (slug: string) =>
  slug
    .split('-')
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join('');

const exportedFolders = new Set(
  Array.from(
    fs
      .readFileSync(
        path.join(coreDirectory, 'src/components/index.ts'),
        'utf-8',
      )
      .matchAll(/from\s+'\.\/([^']+)'/g),
    (match) => match[1]!,
  ),
);

type Folder = { slug: string; exports: ManifestComponent['exports'] };

const folders = new Map<string, Folder>();

for (const component of getComponentApi()) {
  const slug = component.filePath.split('/components/')[1]?.split('/')[0];

  // engine's ForceTheme is re-exported from core but lives outside its folders.
  if (!slug || (!exportedFolders.has(slug) && slug !== 'force-theme')) continue;

  const folder = folders.get(slug) ?? { slug, exports: [] };

  folder.exports.push({
    name: component.name,
    props: component.props.map((prop) => ({
      name: prop.name,
      type: prop.type,
      required: !prop.isOptional,
      ...(prop.description && { description: prop.description }),
      ...(prop.defaultValue && { defaultValue: prop.defaultValue }),
    })),
  });
  folders.set(slug, folder);
}

const ownerByExport = new Map<string, string>();

for (const folder of folders.values()) {
  for (const { name } of folder.exports) {
    ownerByExport.set(name, folder.slug);
  }
}

const readVariants = (configPath: string): Array<ManifestVariantAxis> => {
  if (!fs.existsSync(configPath)) return [];

  const axes = require(configPath)?.variants?.variants;

  if (!Array.isArray(axes)) return [];

  // Options rendered by a custom function carry no props; such an axis says nothing.
  const hasProps = (axis: { options?: Array<{ value?: object }> }) =>
    (axis.options ?? []).some(
      (option) => Object.keys(option.value ?? {}).length > 0,
    );

  return axes.filter(hasProps).map((axis) => ({
    key: axis.key,
    ...(axis.defaultValue && { defaultValue: axis.defaultValue }),
    options: (axis.options ?? []).map(
      (option: { label: string; value?: Record<string, unknown> }) => ({
        label: option.label,
        props: option.value ?? {},
      }),
    ),
  }));
};

type GuideSource = {
  slug: string;
  category: string;
  docsPath: string;
  mdxPath: string;
  designPath?: string;
  configPath?: string;
};

const guideSources: Array<GuideSource> = [];

for (const category of fs.readdirSync(componentDocsDirectory)) {
  const categoryDirectory = path.join(componentDocsDirectory, category);

  if (!fs.statSync(categoryDirectory).isDirectory()) continue;

  for (const slug of fs.readdirSync(categoryDirectory)) {
    const mdxPath = path.join(categoryDirectory, slug, 'web.mdx');

    if (!fs.existsSync(mdxPath)) continue;

    guideSources.push({
      slug,
      category,
      docsPath: `docs/components/${category}/${slug}/web`,
      mdxPath,
      designPath: path.join(categoryDirectory, slug, 'design.mdx'),
      configPath: path.join(categoryDirectory, slug, 'config.js'),
    });
  }
}

for (const file of fs.readdirSync(utilityDocsDirectory)) {
  if (!file.endsWith('.mdx')) continue;

  const slug = file.replace(/\.mdx$/, '');

  guideSources.push({
    slug,
    category: 'utilities',
    docsPath: `docs/utilities/web-utility-components/${slug}`,
    mdxPath: path.join(utilityDocsDirectory, file),
  });
}

const guidesByFolder = new Map<string, Array<ManifestGuide>>();
const orphans: Array<string> = [];

/** A guide belongs to the folder it shares a slug with, else the one it documents most. */
const findOwner = (slug: string, documentedComponents: Array<string>) => {
  if (folders.has(slug)) return slug;

  const counts = new Map<string, number>();

  for (const name of documentedComponents) {
    const owner = ownerByExport.get(name);

    if (owner) counts.set(owner, (counts.get(owner) ?? 0) + 1);
  }

  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0];
};

for (const source of guideSources) {
  const guide = parseGuide(fs.readFileSync(source.mdxPath, 'utf-8'));
  const design =
    source.designPath && fs.existsSync(source.designPath)
      ? parseGuide(fs.readFileSync(source.designPath, 'utf-8'))
      : undefined;
  const owner = findOwner(source.slug, guide.documentedComponents);

  if (!owner) {
    orphans.push(source.docsPath);
    continue;
  }

  const description =
    guide.frontmatter.description ?? design?.frontmatter.description;

  guidesByFolder.set(owner, [
    ...(guidesByFolder.get(owner) ?? []),
    {
      slug: source.slug,
      title: guide.frontmatter.title ?? pascalCase(source.slug),
      category: source.category,
      ...(description && { description }),
      path: source.docsPath,
      variants: source.configPath ? readVariants(source.configPath) : [],
      sections: guide.sections,
    },
  ]);
}

const components: Array<ManifestComponent> = Array.from(folders.values())
  .map((folder) => {
    const guides = (guidesByFolder.get(folder.slug) ?? []).sort(
      (a, b) =>
        Number(b.slug === folder.slug) - Number(a.slug === folder.slug) ||
        a.slug.localeCompare(b.slug),
    );
    const primaryName = pascalCase(folder.slug);
    const name =
      folder.exports.find((item) => item.name === primaryName)?.name ??
      folder.exports[0]!.name;

    return {
      schemaVersion: SCHEMA_VERSION,
      name,
      slug: folder.slug,
      package: CORE_PACKAGE,
      ...(guides[0] && { category: guides[0].category }),
      // A guide for another page (Modal ← bottom-sheet) describes that page, not the component.
      ...(guides[0]?.slug === folder.slug &&
        guides[0].description && { description: guides[0].description }),
      exports: [...folder.exports].sort(
        (a, b) => Number(b.name === name) - Number(a.name === name),
      ),
      guides,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const IDENTIFIER = /^[A-Za-z_]\w*$/;

/** Hooks and style utilities have no prop table; their guide is the whole reference. */
const utilities: Array<ManifestUtility> = fs
  .readdirSync(utilityFunctionDocsDirectory)
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => {
    const slug = file.replace(/\.mdx$/, '');
    const guide = parseGuide(
      fs.readFileSync(path.join(utilityFunctionDocsDirectory, file), 'utf-8'),
    );
    const name = guide.frontmatter.title ?? slug;
    // A guide such as Media documents several functions, one per section title.
    const documented = guide.sections
      .flatMap((section) => section.title.split(','))
      .map((title) => title.trim())
      .filter((title) => IDENTIFIER.test(title) && /^[a-z]/.test(title));

    return {
      schemaVersion: SCHEMA_VERSION,
      name,
      slug,
      kind: /^use[A-Z]/.test(name) ? ('hook' as const) : ('utility' as const),
      package: CORE_PACKAGE,
      ...(guide.frontmatter.description && {
        description: guide.frontmatter.description,
      }),
      path: `docs/utilities/web-utilities/${slug}`,
      names: Array.from(new Set([name, ...documented])),
      sections: guide.sections,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const { version } = JSON.parse(
  fs.readFileSync(path.join(coreDirectory, 'package.json'), 'utf-8'),
);

const index: ManifestIndex = {
  schemaVersion: SCHEMA_VERSION,
  version,
  package: CORE_PACKAGE,
  components: components.map((component) => ({
    name: component.name,
    slug: component.slug,
    ...(component.category && { category: component.category }),
    ...(component.description && { description: component.description }),
    exports: component.exports.map((item) => item.name),
  })),
  utilities: utilities.map((utility) => ({
    name: utility.name,
    slug: utility.slug,
    kind: utility.kind,
    ...(utility.description && { description: utility.description }),
    names: utility.names,
  })),
};

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(path.join(outputDirectory, 'components'), { recursive: true });
fs.mkdirSync(path.join(outputDirectory, 'utilities'), { recursive: true });

fs.writeFileSync(
  path.join(outputDirectory, 'index.json'),
  JSON.stringify(index),
);

for (const component of components) {
  fs.writeFileSync(
    path.join(outputDirectory, 'components', `${component.slug}.json`),
    JSON.stringify(component),
  );
}

for (const utility of utilities) {
  fs.writeFileSync(
    path.join(outputDirectory, 'utilities', `${utility.slug}.json`),
    JSON.stringify(utility),
  );
}

console.log(
  `manifest: ${components.length} components, ${guideSources.length - orphans.length} guides, ${utilities.length} utilities → ${path.relative(root, outputDirectory)}`,
);

if (orphans.length > 0) {
  console.warn(
    `manifest: no component owns these guides, skipped:\n  ${orphans.join('\n  ')}`,
  );
}
