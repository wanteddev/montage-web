import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const packageRoot = path.dirname(import.meta.dirname);
const repoRoot = path.join(packageRoot, '../..');

/**
 * Work happens outside the repository so the agent's project cannot see the
 * Montage source; it gets the same tarballs a consumer would install. The
 * path is resolved because pnpm records `file:` specs against the real path,
 * and a symlinked tmpdir (macOS /var) breaks reinstalling from the lockfile.
 */
export const home =
  process.env.MONTAGE_VIBE_EVAL_HOME ??
  path.join(fs.realpathSync(os.tmpdir()), 'montage-vibe-eval');

const PACKED = ['theme', 'engine', 'icon', 'core', 'cli'];

// Harness and agent lookups are synthetic, so they stay out of usage telemetry.
export const env = { ...process.env, MONTAGE_TELEMETRY: '0' };

const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, stdio: 'pipe', encoding: 'utf-8', env });

const pack = (tarballDirectory) => {
  const manifest = path.join(
    repoRoot,
    'packages/core/dist/manifest/index.json',
  );

  if (!fs.existsSync(manifest)) {
    throw new Error(
      'packages/core/dist/manifest is missing. Run `pnpm build` at the repository root first.',
    );
  }

  fs.rmSync(tarballDirectory, { recursive: true, force: true });
  fs.mkdirSync(tarballDirectory, { recursive: true });

  return Object.fromEntries(
    PACKED.map((name) => {
      const directory = path.join(repoRoot, 'packages', name);
      const { name: packageName } = JSON.parse(
        fs.readFileSync(path.join(directory, 'package.json'), 'utf-8'),
      );

      run('pnpm', ['pack', '--pack-destination', tarballDirectory], directory);

      const tarball = fs
        .readdirSync(tarballDirectory)
        .find((file) => file.startsWith(`montage-ui-${name}-`));

      return [packageName, `file:${path.join(tarballDirectory, tarball)}`];
    }),
  );
};

/**
 * Builds the project every task starts from: the `arm` template with the
 * locally built packages installed and `montage init` already run.
 */
export const prepareBase = () => {
  const base = path.join(home, 'base');
  const tarballs = pack(path.join(home, 'tarballs'));

  fs.rmSync(base, { recursive: true, force: true });
  fs.cpSync(path.join(packageRoot, 'arm'), base, { recursive: true });

  const packagePath = path.join(base, 'package.json');

  fs.writeFileSync(
    packagePath,
    fs
      .readFileSync(packagePath, 'utf-8')
      .replace('__CORE__', tarballs['@montage-ui/core'])
      .replace('__ICON__', tarballs['@montage-ui/icon'])
      .replace('__CLI__', tarballs['@montage-ui/cli']),
  );

  // Without overrides, core's own @montage-ui dependencies would come from the registry.
  fs.writeFileSync(
    path.join(base, 'pnpm-workspace.yaml'),
    `overrides:\n${Object.entries(tarballs)
      .map(([name, spec]) => `  '${name}': '${spec}'`)
      .join('\n')}\nallowBuilds:\n  '@swc/core': true\n  esbuild: true\n`,
  );

  run('pnpm', ['install'], base);

  try {
    run('pnpm', ['exec', 'montage', 'whoami'], base);
  } catch {
    throw new Error(
      'The montage CLI is not signed in, so the agent could not look anything up. Run `montage login` first.',
    );
  }

  run('pnpm', ['exec', 'montage', 'init'], base);

  return base;
};

export const createTaskProject = (base, directory) => {
  fs.rmSync(directory, { recursive: true, force: true });
  fs.cpSync(base, directory, {
    recursive: true,
    // The lockfile points at the tarballs relative to `base`, so it does not move.
    filter: (source) =>
      !['node_modules', 'pnpm-lock.yaml'].includes(path.basename(source)),
  });
  run('pnpm', ['install', '--prefer-offline'], directory);

  return directory;
};

export const loadTasks = (only) =>
  fs
    .readdirSync(path.join(packageRoot, 'tasks'))
    .filter((id) => !only?.length || only.includes(id))
    .map((id) => {
      const directory = path.join(packageRoot, 'tasks', id);

      return {
        ...JSON.parse(
          fs.readFileSync(path.join(directory, 'task.json'), 'utf-8'),
        ),
        probePath: path.join(directory, 'probe.mjs'),
        referencePath: path.join(directory, 'reference.tsx'),
      };
    });
