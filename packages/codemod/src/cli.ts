import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import execa from 'execa';
import inquirer from 'inquirer';

import { MIGRATION_TRANSFORMS } from './constants';
import { runStyleTextTransform } from './style-text-transform';
import { renameWdsVariablesInString } from './transforms/v4/css-variable-map';
import { renameWdsDomIdentifiersInString } from './transforms/v4/dom-identifier-map';
import { renameSemanticTokensInString } from './transforms/v4/semantic-token-map';

/**
 * Transforms that also need to rewrite stylesheets, which jscodeshift cannot
 * parse. Keyed by transform name; the value is the text rename applied to
 * .css/.scss/.sass/.less files.
 */
const STYLE_TEXT_TRANSFORMS: Record<
  string,
  (source: string, file: string) => string
> = {
  'css-variable-migration': (source, file) =>
    renameWdsVariablesInString(source, {
      onUnresolved: (excerpt) => {
        console.log(
          `${file}: --wds-modal-content-margin의 축(-x / -y)을 정하지 못해 --modal-content-margin으로 남깁니다 — 수동 확인이 필요합니다: ${excerpt}`,
        );
      },
    }),
  'dom-identifier-migration': renameWdsDomIdentifiersInString,
  'semantic-token-migration': renameSemanticTokensInString,
};

// This file is an ES module, so `require.resolve` and `__dirname` are rebuilt from its URL.
export const jscodeshiftExecutable = createRequire(import.meta.url).resolve(
  '.bin/jscodeshift',
);
export const transformerDirectory = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  'transforms',
);

const HELP = `
    Usage
      $ npx @montage-ui/codemod <transform> <path> <...options>
        transform    One of the choices from https://github.com/wanteddev/montage-web/tree/main/packages/codemod
        path         Files or directory to transform. Can be a glob like pages/**.js
`;

const TRANSFORMER_INQUIRER_CHOICES = Object.entries(MIGRATION_TRANSFORMS)
  .map(([version, transformers]) => {
    return Object.entries(transformers).map(([value, name]) => {
      return { name, value: `${version}/${value}` };
    });
  })
  .flat();

const VERSIONS = Object.keys(MIGRATION_TRANSFORMS);

const run = () => {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { help: { type: 'boolean', short: 'h' } },
  });

  if (values.help) {
    console.log(HELP);
    return;
  }

  const cli = { input: positionals };

  const matchedTransformer = TRANSFORMER_INQUIRER_CHOICES.find(
    (x) => x.value.replace(/v([0-9]+)\//, '') === cli.input[0],
  )?.value;

  if (cli.input[0] && !matchedTransformer) {
    console.error('Invalid transform choice, pick one of:');
    console.error(
      TRANSFORMER_INQUIRER_CHOICES.map(
        (x) => '- ' + x.value.replace(/v([0-9]+)\//, ''),
      ).join('\n'),
    );
    process.exit(1);
  }

  inquirer
    .prompt<{
      files?: string;
      version?: string;
    }>([
      {
        type: 'input',
        name: 'files',
        message: 'codemod를 적용할 디렉토리를 입력하세요.',
        when: !cli.input[1],
        default: 'src',
        filter: (files) => files.trim(),
      },
      {
        type: 'list',
        name: 'version',
        message: '마이그레이션 대상 버전을 선택하세요.',
        when: !cli.input[0],
        pageSize: 5,
        choices: VERSIONS,
      },
    ])
    .then(async (answers) => {
      const { version, files } = answers;

      const filesBeforeExpansion = cli.input[1] || files;
      let selectedTransformer = matchedTransformer;

      if (version) {
        const choices = TRANSFORMER_INQUIRER_CHOICES.filter((x) =>
          x.value.startsWith(version),
        );

        const { transformer } = await inquirer.prompt<{
          transformer?: string;
        }>([
          {
            type: 'list',
            name: 'transformer',
            message: '실행할 transformer를 선택하세요.',
            pageSize: 5,
            choices,
            loop: false,
          },
        ]);

        selectedTransformer = transformer;
      }

      return runTransform({
        files: filesBeforeExpansion!,
        transformer: selectedTransformer!,
      });
    });
};

const runTransform = ({
  files,
  transformer,
}: {
  files: string;
  transformer: string;
}) => {
  const transformerPath = path.join(transformerDirectory, `${transformer}.mjs`);

  let args: Array<string> = [];

  args.push('--verbose=2');

  args.push('--ignore-pattern=**/node_modules/**');
  args.push('--ignore-pattern=**/.next/**');
  args.push('--ignore-pattern=**/dist/**');

  args.push('--extensions=tsx,ts,jsx,js');

  args = args.concat(['--transform', transformerPath]);

  args = args.concat(files);

  const result = execa.sync(jscodeshiftExecutable, args, {
    stdio: 'inherit',
    stripFinalNewline: false,
  });

  if (result.failed) {
    throw new Error(`jscodeshift exited with code ${result.exitCode}`);
  }

  // Some transforms also rewrite stylesheets, which jscodeshift cannot parse —
  // run the matching text pass over .css/.scss/.sass/.less files.
  const styleRename = Object.entries(STYLE_TEXT_TRANSFORMS).find(([name]) =>
    transformer.endsWith(name),
  )?.[1];

  if (styleRename) {
    runStyleTextTransform(files, styleRename);
  }
};

run();
