import path from 'node:path';
import { parseArgs } from 'node:util';

import { version as cliVersion } from '../package.json';

import {
  getComponents,
  listComponents,
  renderComponent,
  renderComponentList,
} from './commands/component';
import { init } from './commands/init';
import {
  getUtility,
  listUtilities,
  renderUtility,
  renderUtilityList,
} from './commands/utility';
import { CliError } from './errors';
import { loadManifest } from './manifest/load';
import { searchComponents } from './manifest/search';

import type { Detail } from './commands/component';

const API_VERSION = 1;

const HELP = `montage — look up Montage components from the version installed in this project

Usage
  montage component --list [--category <name>]   List components by category
  montage component <Name...> [--detail full]    Props, variants and examples
  montage component <Name> --section <title>     One guide section with its examples
  montage utility [--list | <name>]              Hooks and style utilities (useThemeControl, respondTo, …)
  montage search <query>                         Find a component, hook or utility by need
  montage init [--file <path>...] [--check]      Write Montage guidance into AGENTS.md / CLAUDE.md

Options
  --json           Structured output: { apiVersion, type, data, meta } or { apiVersion, error }
  --detail <lvl>   brief (default) | full
  --section <t>    Only the guide sections whose title contains <t>
  --cwd <dir>      Project to read @montage-ui/core from (default: current directory)
  --check          init: exit 1 when the guidance is missing or stale, write nothing
  -v, --version
  -h, --help`;

type Answer = { type: string; data: unknown; text: string };

const run = (argv: Array<string>): Answer => {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      json: { type: 'boolean' },
      list: { type: 'boolean' },
      check: { type: 'boolean' },
      category: { type: 'string' },
      detail: { type: 'string' },
      section: { type: 'string' },
      cwd: { type: 'string' },
      file: { type: 'string', multiple: true },
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
    },
  });
  const [command, ...args] = positionals;

  if (values.version) {
    return { type: 'version', data: { cli: cliVersion }, text: cliVersion };
  }

  if (values.help || !command) {
    return { type: 'help', data: { usage: HELP }, text: HELP };
  }

  const detail = values.detail ?? 'brief';

  if (detail !== 'brief' && detail !== 'full') {
    throw new CliError(
      'ERR_USAGE',
      `--detail takes brief or full, got "${detail}".`,
    );
  }

  const cwd = path.resolve(values.cwd ?? process.cwd());

  switch (command) {
    case 'component': {
      const manifest = loadManifest(cwd);

      if (values.list || args.length === 0) {
        const components = listComponents(manifest, values.category);

        return {
          type: 'component-list',
          data: { components },
          text: `${renderComponentList(components)}\n\n(+n) = sub-components. Details: montage component <Name>`,
        };
      }

      const answers = getComponents(manifest, args);

      return {
        type: 'component',
        data: { components: answers },
        text: answers
          .map((answer) =>
            renderComponent(
              answer,
              manifest.index.version,
              detail as Detail,
              values.section,
            ),
          )
          .join('\n\n---\n\n'),
      };
    }

    case 'utility': {
      const manifest = loadManifest(cwd);

      if (values.list || args.length === 0) {
        const utilities = listUtilities(manifest);

        return {
          type: 'utility-list',
          data: { utilities },
          text: `${renderUtilityList(utilities)}\n\nDetails: montage utility <name>`,
        };
      }

      const utilities = Array.from(
        new Set(args.map((name) => getUtility(manifest, name))),
      );

      return {
        type: 'utility',
        data: { utilities },
        text: utilities
          .map((utility) =>
            renderUtility(
              utility,
              manifest.index.version,
              detail as Detail,
              values.section,
            ),
          )
          .join('\n\n---\n\n'),
      };
    }

    case 'search': {
      if (args.length === 0) {
        throw new CliError(
          'ERR_USAGE',
          'search needs a query: montage search <query>',
        );
      }

      const manifest = loadManifest(cwd);
      const results = searchComponents(manifest, args.join(' ')).slice(0, 10);

      return {
        type: 'search',
        data: { results },
        text:
          results.length === 0
            ? 'No match. List everything with: montage component --list'
            : results
                .map(
                  (result) =>
                    `${result.name} [${result.category ?? 'other'}] — matched ${result.matched}\n  → ${result.command}`,
                )
                .join('\n'),
      };
    }

    case 'init': {
      const results = init(loadManifest(cwd), cwd, {
        files: values.file,
        check: values.check,
      });

      return {
        type: 'init',
        data: { files: results },
        text: results
          .map((result) => `${result.status}: ${result.file}`)
          .join('\n'),
      };
    }

    default:
      throw new CliError(
        'ERR_UNKNOWN_COMMAND',
        `Unknown command "${command}".`,
        ['component', 'utility', 'search', 'init'],
      );
  }
};

const main = () => {
  const argv = process.argv.slice(2);
  const json = argv.includes('--json');

  try {
    const answer = run(argv);

    console.log(
      json
        ? JSON.stringify({
            apiVersion: API_VERSION,
            type: answer.type,
            data: answer.data,
            meta: { cli: cliVersion },
          })
        : answer.text,
    );
  } catch (error) {
    const cliError =
      error instanceof CliError
        ? error
        : new CliError('ERR_USAGE', (error as Error).message);

    if (json) {
      console.log(
        JSON.stringify({
          apiVersion: API_VERSION,
          error: {
            code: cliError.code,
            message: cliError.message,
            suggestions: cliError.suggestions,
          },
        }),
      );
    } else {
      console.error(
        `${cliError.code}: ${cliError.message}${
          cliError.suggestions.length > 0
            ? `\nDid you mean: ${cliError.suggestions.join(', ')}`
            : ''
        }`,
      );
    }

    process.exitCode = 1;
  }
};

main();
