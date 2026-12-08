import fs from 'node:fs';
import path from 'node:path';

const DEPENDENCY_FIELDS = [
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'optionalDependencies',
] as const;

/** Folders a package is never found in, or that are too large to look through. */
const SKIPPED = new Set(['node_modules', 'dist', 'build', 'out', 'coverage']);
/** Deep enough for `apps/<name>` and `packages/<group>/<name>`, shallow enough to stay fast. */
const MAX_DEPTH = 4;
const MAX_FOLDERS = 5000;

/** The names a folder's package.json depends on, in any dependency field. */
export const declaredDependencies = (directory: string): Array<string> => {
  try {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(directory, 'package.json'), 'utf-8'),
    ) as Record<string, Record<string, string> | undefined>;

    return DEPENDENCY_FIELDS.flatMap((field) =>
      Object.keys(manifest[field] ?? {}),
    );
  } catch {
    return [];
  }
};

/**
 * The folders below `cwd` whose package.json depends on `packageName`,
 * relative to `cwd`. A session often starts at the root of a monorepo, where
 * the package is not installed, and these are the folders to run from.
 *
 * It walks the folders instead of reading the workspace settings, so it
 * answers the same way for every package manager.
 */
export const findDependents = (cwd: string, packageName: string) => {
  const root = path.resolve(cwd);
  const found: Array<string> = [];
  let queue = [root];
  let visited = 0;

  for (let depth = 0; depth <= MAX_DEPTH && queue.length > 0; depth += 1) {
    const next: Array<string> = [];

    for (const directory of queue) {
      visited += 1;

      if (visited > MAX_FOLDERS) return found.sort();

      if (
        directory !== root &&
        declaredDependencies(directory).includes(packageName)
      ) {
        found.push(path.relative(root, directory));
      }

      let entries: Array<fs.Dirent>;

      try {
        entries = fs.readdirSync(directory, { withFileTypes: true });
      } catch {
        continue;
      }

      for (const entry of entries) {
        if (
          entry.isDirectory() &&
          !entry.name.startsWith('.') &&
          !SKIPPED.has(entry.name)
        ) {
          next.push(path.join(directory, entry.name));
        }
      }
    }

    queue = next;
  }

  return found.sort();
};

const MAX_SHOWN = 8;

/** The `--cwd` values to offer when `packageName` is not installed in `cwd`, as lines of text. */
export const renderDependents = (cwd: string, packageName: string) => {
  const dependents = findDependents(cwd, packageName);

  if (dependents.length === 0) return undefined;

  const shown = dependents.slice(0, MAX_SHOWN).map((item) => `  --cwd ${item}`);
  const rest = dependents.length - shown.length;

  return [...shown, ...(rest > 0 ? [`  … and ${rest} more`] : [])].join('\n');
};
