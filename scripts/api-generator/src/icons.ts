import fs from 'node:fs';
import path from 'node:path';

export type IconSource = { name: string; description: string };

const iconBarrelPath = path.join(
  process.cwd(),
  '../../packages/icon/src/index.ts',
);

/** Every icon `@montage-ui/icon` exports, with the JSDoc the Figma sync wrote above it. */
export const readIcons = (): Array<IconSource> => {
  const iconDirectory = path.dirname(iconBarrelPath);
  const exports = Array.from(
    fs
      .readFileSync(iconBarrelPath, 'utf-8')
      .matchAll(/export\s*\{\s*default\s+as\s+(\w+)\s*\}\s*from\s*'([^']+)'/g),
    (match) => ({ name: match[1], modulePath: match[2] }),
  );

  return exports.map(({ name, modulePath }) => {
    const filePath = path.join(iconDirectory, `${modulePath}.tsx`);
    let description = '';

    if (fs.existsSync(filePath)) {
      const jsdoc = fs
        .readFileSync(filePath, 'utf-8')
        .match(/\/\*\*\s*\n([\s\S]*?)\*\//);

      if (jsdoc) {
        description = jsdoc[1]
          .split('\n')
          .map((line) => line.replace(/^\s*\*\s?/, '').trim())
          .filter(Boolean)
          .join('\n');
      }
    }

    return { name, description };
  });
};
