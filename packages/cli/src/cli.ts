import path from 'node:path';
import { parseArgs } from 'node:util';

import { version as cliVersion } from '../package.json';

import {
  deleteCredentials,
  getAuthUrl,
  readCredentials,
} from './auth/credentials';
import { login } from './auth/login';
import { requireSession } from './auth/session';
import { trackCommand } from './auth/track';
import { brandSearchResults, renderBrand } from './commands/brand';
import {
  getComponents,
  listComponents,
  renderComponent,
  renderComponentList,
} from './commands/component';
import { renderDoctor, runDoctor } from './commands/doctor';
import {
  iconSearchResults,
  renderIconList,
  renderIconMatches,
  requireIconQuery,
  searchIcons,
} from './commands/icon';
import { init } from './commands/init';
import {
  getTokens,
  listTokenGroups,
  renderTokenOverview,
  renderTokens,
} from './commands/token';
import {
  getUtility,
  listUtilities,
  renderUtility,
  renderUtilityList,
} from './commands/utility';
import { CliError } from './errors';
import {
  loadBrandManifest,
  loadIconManifest,
  loadManifest,
} from './manifest/load';
import { searchComponents } from './manifest/search';
import {
  CLI_BIN,
  cliCommand,
  resolveInvocation,
  setInvocation,
} from './runner';

import type { Credentials } from './auth/credentials';
import type { Detail } from './commands/component';
import type { DocTopic } from './manifest/load';

const API_VERSION = 1;

const HELP = `montage — look up Montage components from the version installed in this project

Usage
  montage component --list [--category <name>]   List components by category
  montage component <Name...> [--detail full]    Props, guide and examples
  montage component <Name> --section <title>     One guide section with its examples
  montage utility [--list | <name>]              Hooks and style utilities (useThemeControl, respondTo, …)
  montage token [<path>...]                      Design tokens: how to use them, or the values under a path
  montage icon <words> | --list                  Find an icon by meaning, with its import line
  montage brand                                  The Wanted logo from @montage-ui/brand, and how to use it
  montage search <query>                         Find a component, hook, utility, token or icon by need
  montage docs [<topic>]                         Guides by topic, e.g. docs getting-started
  montage init [--file <path>...] [--check]      Write Montage guidance into AGENTS.md / CLAUDE.md
  montage doctor                                 Check the install: versions, manifest, agent docs, login
  montage login | logout | whoami                Sign in with your company account (required for every lookup)

Options
  --json           Structured output: { apiVersion, type, data, meta } or { apiVersion, error }
  --detail <lvl>   brief (default) | full
  --section <t>    Only the guide sections whose title contains <t>
  --cwd <dir>      Project to read @montage-ui/core from (default: current directory)
  --check          init: exit 1 when the guidance is missing or stale, write nothing
  -v, --version
  -h, --help`;

type Answer = {
  type: string;
  data: unknown;
  text: string;
  /** Reported with a search, so searches that find nothing can be counted. */
  resultCount?: number;
  /** Set when the command ran but what it found should fail a script. */
  failed?: boolean;
};

const DATA_COMMANDS = [
  'docs',
  'component',
  'utility',
  'token',
  'icon',
  'brand',
  'search',
  'init',
];

/** Guides that are read whole, by topic. */
const DOC_TOPICS: Array<{ name: DocTopic; description: string }> = [
  {
    name: 'getting-started',
    description: 'Install and setup steps for a new project',
  },
];

/** Icons and brand assets join a search only where their packages are installed. */
const optional = <T>(load: () => T): T | undefined => {
  try {
    return load();
  } catch {
    return undefined;
  }
};
const COMMANDS = [...DATA_COMMANDS, 'doctor', 'login', 'logout', 'whoami'];

/** What the signed-in command was, kept so `main` can report it either way it ends. */
let tracked:
  | { credentials: Credentials; command: string; args: Array<string> }
  | undefined;

const run = async (argv: Array<string>): Promise<Answer> => {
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

  setInvocation(resolveInvocation(cwd));

  if (!COMMANDS.includes(command)) {
    throw new CliError(
      'ERR_UNKNOWN_COMMAND',
      `Unknown command "${command}".`,
      COMMANDS,
    );
  }

  if (command === 'login') {
    const credentials = await login({
      onUrl: (url) =>
        console.error(
          `Opening the browser to sign in. If it does not open, visit:\n${url}\n`,
        ),
    });

    return {
      type: 'login',
      data: { email: credentials.email },
      text: `Signed in as ${credentials.email ?? 'unknown'}.`,
    };
  }

  if (command === 'logout') {
    deleteCredentials();

    return { type: 'logout', data: {}, text: 'Signed out.' };
  }

  if (command === 'whoami') {
    const credentials = readCredentials();

    if (!credentials) {
      throw new CliError(
        'ERR_LOGIN_REQUIRED',
        `Not signed in. Run \`${cliCommand('login')}\`.`,
      );
    }

    return {
      type: 'whoami',
      data: { email: credentials.email, authUrl: getAuthUrl() },
      text: `${credentials.email ?? 'unknown'} (${getAuthUrl()})`,
    };
  }

  if (command === 'doctor') {
    const checks = runDoctor(cwd);

    return {
      type: 'doctor',
      data: { checks },
      text: renderDoctor(checks),
      failed: checks.some((check) => check.status === 'fail'),
    };
  }

  tracked = { credentials: await requireSession(), command, args };

  switch (command) {
    case 'component': {
      const manifest = loadManifest(cwd);

      if (values.list || args.length === 0) {
        const components = listComponents(manifest, values.category);

        return {
          type: 'component-list',
          data: { components },
          text: `${renderComponentList(components)}\n\n(+n) = sub-components. Details: ${cliCommand('component <Name>')}`,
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
          text: `${renderUtilityList(utilities)}\n\nDetails: ${cliCommand('utility <name>')}`,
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

    case 'token': {
      const manifest = loadManifest(cwd);

      if (args.length === 0) {
        const groups = listTokenGroups(manifest);

        return {
          type: 'token-overview',
          data: { groups },
          text: renderTokenOverview(groups),
        };
      }

      const answers = args.map((query) => getTokens(manifest, query));

      return {
        type: 'token',
        data: { tokens: answers },
        text: answers.map(renderTokens).join('\n\n'),
      };
    }

    case 'icon': {
      const manifest = loadIconManifest(cwd);

      if (values.list) {
        return {
          type: 'icon-list',
          data: {
            package: manifest.package,
            version: manifest.version,
            icons: manifest.icons.map((icon) => icon.name),
          },
          text: renderIconList(manifest),
        };
      }

      const query = requireIconQuery(args);
      const result = searchIcons(manifest, query);

      return {
        type: 'icon',
        data: { query, total: result.total, icons: result.matches },
        text: renderIconMatches(query, result),
        resultCount: result.total,
      };
    }

    case 'brand': {
      const manifest = loadBrandManifest(cwd);

      return {
        type: 'brand',
        data: { assets: manifest.assets },
        text: `${renderBrand(manifest)}\n\nThe symbol mark alone is an icon: ${cliCommand('icon symbol')}`,
      };
    }

    case 'search': {
      if (args.length === 0) {
        throw new CliError(
          'ERR_USAGE',
          `search needs a query: ${cliCommand('search <query>')}`,
        );
      }

      const manifest = loadManifest(cwd);
      const query = args.join(' ');
      const icons = optional(() => loadIconManifest(cwd));
      const brand = optional(() => loadBrandManifest(cwd));
      const results = [
        ...searchComponents(manifest, query),
        ...(icons ? iconSearchResults(icons, query) : []),
        ...(brand ? brandSearchResults(brand, query) : []),
      ]
        .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
        .slice(0, 10);

      return {
        type: 'search',
        data: { results },
        resultCount: results.length,
        text:
          results.length === 0
            ? `No match. List everything with: ${cliCommand('component --list')}`
            : results
                .map(
                  (result) =>
                    `${result.name} [${result.category ?? 'other'}] — matched ${result.matched}\n  → ${cliCommand(result.command.slice(CLI_BIN.length + 1))}`,
                )
                .join('\n'),
      };
    }

    case 'docs': {
      const [topic] = args;

      if (!topic) {
        return {
          type: 'docs-list',
          data: { topics: DOC_TOPICS },
          text: `${DOC_TOPICS.map((item) => `${item.name} — ${item.description}`).join('\n')}\n\nRead one: ${cliCommand('docs <topic>')}`,
        };
      }

      const found = DOC_TOPICS.find((item) => item.name === topic);

      if (!found) {
        throw new CliError(
          'ERR_UNKNOWN_DOC',
          `No doc "${topic}".`,
          DOC_TOPICS.map((item) => item.name),
        );
      }

      const text = loadManifest(cwd).readDoc(found.name);

      if (!text) {
        throw new CliError(
          'ERR_MANIFEST_NOT_FOUND',
          `The installed @montage-ui/core does not ship the "${found.name}" doc.`,
        );
      }

      return { type: 'docs', data: { topic: found.name, text }, text };
    }

    case 'init': {
      const results = init(loadManifest(cwd), cwd, {
        invocation: resolveInvocation(cwd),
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
      );
  }
};

const report = (
  status: 'success' | 'failure',
  detail: { errorCode?: string; resultCount?: number } = {},
) => {
  if (!tracked) return;

  trackCommand(tracked.credentials, {
    command: tracked.command,
    args: tracked.args,
    status,
    ...(detail.errorCode && { errorCode: detail.errorCode }),
    ...(detail.resultCount !== undefined && {
      resultCount: detail.resultCount,
    }),
    cliVersion,
  });
};

const main = async () => {
  const argv = process.argv.slice(2);
  const json = argv.includes('--json');

  try {
    const answer = await run(argv);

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
    report('success', { resultCount: answer.resultCount });

    if (answer.failed) process.exitCode = 1;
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

    report('failure', { errorCode: cliError.code });
    process.exitCode = 1;
  }
};

void main();
