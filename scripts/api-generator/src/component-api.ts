import path from 'node:path';

import { Parser } from './parser';

import type { ComponentInfo } from './types';

const componentFilter = /components\/.*\/(?!.*\.test\.tsx?$).*\.tsx?$/;

const packages = [
  {
    tsconfigPath: path.join(process.cwd(), '../../packages/core/tsconfig.json'),
  },
  {
    tsconfigPath: path.join(
      process.cwd(),
      '../../packages/engine/tsconfig.json',
    ),
    // Re-exported from core, so people import them from core.
    filter: /components\/(force-theme|box)\//,
  },
];

/** core's ThemeProvider sits beside `components`, not inside it. */
const providerFilter = /\/core\/src\/theme-provider\/index\.tsx$/;

export const getComponentApi = (): Array<ComponentInfo> =>
  packages
    .flatMap(({ tsconfigPath, filter }) => {
      const parser = new Parser(tsconfigPath);

      const exportDeclarations = parser
        .getExportedItems()
        .filter(
          (item) =>
            (item.filePath.match(componentFilter) &&
              (!filter || item.filePath.match(filter))) ||
            (!filter && item.filePath.match(providerFilter)),
        );

      return parser.parse(exportDeclarations);
    })
    .filter((item, index, self) => {
      return (
        self.findIndex(
          (other) =>
            other.name === item.name && other.filePath === item.filePath,
        ) === index
      );
    });
