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
    filter: /components\/force-theme\//,
  },
];

export const getComponentApi = (): Array<ComponentInfo> =>
  packages
    .flatMap(({ tsconfigPath, filter }) => {
      const parser = new Parser(tsconfigPath);

      const exportDeclarations = parser
        .getExportedItems()
        .filter(
          (item) =>
            item.filePath.match(componentFilter) &&
            (!filter || item.filePath.match(filter)),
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
