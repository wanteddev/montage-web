import fs from 'node:fs';
import path from 'node:path';

/**
 * The hosted server cannot read a project's node_modules, so it carries the
 * manifest of the core it is released with.
 */
const packageRoot = path.dirname(import.meta.dirname);
const packagesDirectory = path.join(packageRoot, '../../packages');
const manifestDirectory = path.join(packagesDirectory, 'core/dist/manifest');
const indexPath = path.join(manifestDirectory, 'index.json');

if (!fs.existsSync(indexPath)) {
  throw new Error(
    'packages/core/dist/manifest is missing. Build @montage-ui/core first.',
  );
}

const read = (file) => JSON.parse(fs.readFileSync(file, 'utf-8'));

/** Icons and brand marks ship in packages of their own, each with its manifest. */
const openPackageManifest = (name) => {
  const directory = path.join(packagesDirectory, name, 'dist/manifest');
  const packageIndexPath = path.join(directory, 'index.json');

  if (!fs.existsSync(packageIndexPath)) {
    throw new Error(
      `packages/${name}/dist/manifest is missing. Build @montage-ui/${name} first.`,
    );
  }

  return { directory, index: read(packageIndexPath) };
};

const icon = openPackageManifest('icon');
const brand = openPackageManifest('brand');
const dummy = openPackageManifest('dummy');

const index = read(indexPath);
const components = Object.fromEntries(
  index.components.map(({ slug }) => [
    slug,
    read(path.join(manifestDirectory, 'components', `${slug}.json`)),
  ]),
);
const utilities = Object.fromEntries(
  (index.utilities ?? []).map(({ slug }) => [
    slug,
    read(path.join(manifestDirectory, 'utilities', `${slug}.json`)),
  ]),
);
const outputDirectory = path.join(packageRoot, 'src/generated');

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(
  path.join(outputDirectory, 'manifest.json'),
  JSON.stringify({
    index,
    components,
    utilities,
    tokens: read(path.join(manifestDirectory, 'tokens.json')),
    icons: {
      ...icon.index,
      icons: read(path.join(icon.directory, 'icons.json')).icons,
    },
    docs: Object.fromEntries(
      (index.docs ?? []).map(({ name }) => [
        name,
        fs.readFileSync(
          path.join(manifestDirectory, 'docs', `${name}.md`),
          'utf-8',
        ),
      ]),
    ),
    dummy: {
      ...dummy.index,
      components: dummy.index.components.map(({ slug }) =>
        read(path.join(dummy.directory, 'components', `${slug}.json`)),
      ),
    },
    brand: {
      ...brand.index,
      assets: brand.index.assets.map(({ slug }) =>
        read(path.join(brand.directory, 'assets', `${slug}.json`)),
      ),
    },
  }),
);
