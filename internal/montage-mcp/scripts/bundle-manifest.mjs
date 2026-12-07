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
const readPackageManifest = (name, file) => {
  const manifestPath = path.join(
    packagesDirectory,
    name,
    'dist/manifest',
    file,
  );

  if (!fs.existsSync(manifestPath)) {
    throw new Error(
      `packages/${name}/dist/manifest/${file} is missing. Build @montage-ui/${name} first.`,
    );
  }

  return read(manifestPath);
};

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
    icons: readPackageManifest('icon', 'icons.json'),
    brand: readPackageManifest('brand', 'brand.json'),
  }),
);
