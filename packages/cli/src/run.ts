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
import {
  brandSearchResults,
  dummySearchResults,
  renderBrand,
  renderDummy,
} from './commands/brand';
import {
  getComponents,
  listComponents,
  renderComponent,
  renderComponentList,
  selectComponent,
} from './commands/component';
import { renderDoctor, runDoctor } from './commands/doctor';
import {
  iconSearchResults,
  listIcons,
  renderIconList,
  renderIconMatches,
  searchIcons,
} from './commands/icon';
import { hasAgentDocs, init, renderAgentDocs } from './commands/init';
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
  selectUtility,
} from './commands/utility';
import { CliError } from './errors';
import { isGlobalInstall } from './global';
import {
  loadBrandManifest,
  loadDummyManifest,
  loadIconManifest,
  loadManifest,
} from './manifest/load';
import { searchComponents, searchDocs } from './manifest/search';
import { setupNotice } from './notice';
import {
  CLI_BIN,
  commandFormat,
  resolveInvocation,
  withCommandFormat,
} from './runner';

import type { Detail } from './commands/component';
import type { CommandFormat } from './runner';

const API_VERSION = 1;

type Answer = {
  type: string;
  data: unknown;
  text: string;
  /** Reported with a search, so searches that find nothing can be counted. */
  resultCount?: number;
  /** Set when the command ran but what it found should fail a script. */
  failed?: boolean;
  /** Said beside the answer, on stderr, so it never mixes into the output. */
  notice?: string;
};

const OPTIONS = {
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
} as const;

type OptionName = keyof typeof OPTIONS;

type Values = {
  json?: boolean;
  list?: boolean;
  check?: boolean;
  category?: string;
  detail?: string;
  section?: string;
  cwd?: string;
  file?: Array<string>;
  help?: boolean;
  version?: boolean;
};

/** Options every command takes. */
const GLOBAL_OPTIONS: Array<OptionName> = ['json', 'cwd', 'help', 'version'];

type Context = {
  cwd: string;
  args: Array<string>;
  values: Values;
  detail: Detail;
  /** How a command written into the project's files should start: the project's own form. */
  invocation: string;
  /** How a command this run prints should start: the bare name when the global copy ran. */
  command: CommandFormat;
};

type Command = {
  name: string;
  /** Usage lines for the help text: what to type, and what it does. */
  help: Array<[usage: string, summary: string]>;
  /** The options it takes besides the global ones. */
  options?: Array<OptionName>;
  /** How many names or words it takes; any number when absent. */
  maxArgs?: number;
  /** Whether it needs a signed-in session. Lookups do; setup and diagnosis do not. */
  session: boolean | ((context: Context) => boolean);
  run: (context: Context) => Answer | Promise<Answer>;
};

/** Icons, brand assets and layout placeholders join a search only where their packages are installed. */
const optional = <T>(load: () => T): T | undefined => {
  try {
    return load();
  } catch {
    return undefined;
  }
};

/** `--list` prints everything, so a name beside it is a mistake rather than a filter. */
const refuseNamesWithList = ({ values, args }: Context, name: string) => {
  if (values.list && args.length > 0) {
    throw new CliError(
      'ERR_USAGE',
      `${name} --list takes no name. Drop --list to look "${args[0]}" up.`,
    );
  }
};

/**
 * What to try after a search that found nothing. A long or natural-language
 * query fails on words that are in no name or keyword, so the way out is
 * fewer words, the English name, or the list of what exists.
 */
const renderNoMatch = (
  query: string,
  manifest: ReturnType<typeof loadManifest>,
  command: CommandFormat,
) => {
  const categories = Array.from(
    new Set(
      manifest.index.components.flatMap((entry) =>
        entry.category ? [entry.category] : [],
      ),
    ),
  ).sort();

  return [
    `No match for "${query}".`,
    '- Search with one or two words, or the English name of the pattern (dropdown, dialog, tooltip).',
    `- Browse by category: ${command('component --list --category <name>')} (${categories.join(', ')})`,
    `- List everything: ${command('component --list')}`,
  ].join('\n');
};

const COMMANDS: Array<Command> = [
  {
    name: 'component',
    help: [
      ['component --list [--category <name>]', 'List components by category'],
      ['component <Name...> [--detail full]', 'Props, guide and examples'],
      [
        'component <Name> --section <title>',
        'One guide section with its examples',
      ],
    ],
    options: ['list', 'category', 'detail', 'section'],
    session: true,
    run: (context) => {
      const { cwd, args, values, detail, command } = context;
      refuseNamesWithList(context, 'component');

      const manifest = loadManifest(cwd);

      if (values.list || args.length === 0) {
        const components = listComponents(manifest, values.category);

        return {
          type: 'component-list',
          data: { components },
          text: `${renderComponentList(components)}\n\n(+n) = sub-components. Details: ${command('component <Name>')}`,
        };
      }

      const answers = getComponents(manifest, args, command);

      return {
        type: 'component',
        data: {
          components: answers.map((answer) =>
            selectComponent(answer, detail, values.section),
          ),
        },
        text: answers
          .map((answer) =>
            renderComponent(
              answer,
              manifest.index.version,
              detail,
              values.section,
              command,
            ),
          )
          .join('\n\n---\n\n'),
      };
    },
  },
  {
    name: 'utility',
    help: [
      [
        'utility [--list | <name...>]',
        'Hooks and style utilities (useThemeControl, respondTo, …)',
      ],
    ],
    options: ['list', 'detail', 'section'],
    session: true,
    run: (context) => {
      const { cwd, args, values, detail, command } = context;
      refuseNamesWithList(context, 'utility');

      const manifest = loadManifest(cwd);

      if (values.list || args.length === 0) {
        const utilities = listUtilities(manifest);

        return {
          type: 'utility-list',
          data: { utilities },
          text: `${renderUtilityList(utilities)}\n\nDetails: ${command('utility <name>')}`,
        };
      }

      // Several names can resolve to one guide, e.g. respondTo and respondUp.
      const utilities = Array.from(
        new Map(
          args
            .map((name) => getUtility(manifest, name))
            .map((utility) => [utility.slug, utility]),
        ).values(),
      );

      return {
        type: 'utility',
        data: {
          utilities: utilities.map((utility) =>
            selectUtility(utility, detail, values.section),
          ),
        },
        text: utilities
          .map((utility) =>
            renderUtility(
              utility,
              manifest.index.version,
              detail,
              values.section,
            ),
          )
          .join('\n\n---\n\n'),
      };
    },
  },
  {
    name: 'token',
    help: [
      [
        'token [<path|hex>...]',
        'Design tokens: how to use them, the values under a path, or the tokens a hex color is',
      ],
    ],
    session: true,
    run: ({ cwd, args, command }) => {
      const manifest = loadManifest(cwd);

      if (args.length === 0) {
        const groups = listTokenGroups(manifest);

        return {
          type: 'token-overview',
          data: { groups },
          text: renderTokenOverview(groups, command),
        };
      }

      const answers = Array.from(new Set(args)).map((query) =>
        getTokens(manifest, query),
      );

      return {
        type: 'token',
        data: { tokens: answers },
        text: answers.map(renderTokens).join('\n\n'),
      };
    },
  },
  {
    name: 'icon',
    help: [
      [
        'icon <words> | --list',
        'Find an icon by meaning, with its import line',
      ],
    ],
    options: ['list'],
    session: true,
    run: (context) => {
      const { cwd, args, values, command } = context;
      refuseNamesWithList(context, 'icon');

      const manifest = loadIconManifest(cwd);

      if (values.list) {
        return {
          type: 'icon-list',
          data: {
            package: manifest.package,
            version: manifest.version,
            icons: listIcons(manifest),
          },
          text: renderIconList(manifest, command),
        };
      }

      if (args.length === 0) {
        throw new CliError(
          'ERR_USAGE',
          `icon needs words to search for, or --list: ${command('icon <words>')}`,
        );
      }

      const query = args.join(' ');
      const result = searchIcons(manifest, query);

      return {
        type: 'icon',
        data: { query, total: result.total, icons: result.matches },
        text: renderIconMatches(query, result, command),
        resultCount: result.total,
      };
    },
  },
  {
    name: 'brand',
    help: [['brand', 'The Wanted logo from @montage-ui/brand, and its rules']],
    maxArgs: 0,
    session: true,
    run: ({ cwd, command }) => {
      const manifest = loadBrandManifest(cwd);

      return {
        type: 'brand',
        data: { assets: manifest.assets },
        text: `${renderBrand(manifest)}\n\nThe symbol mark alone is an icon: ${command('icon symbol')}`,
      };
    },
  },
  {
    name: 'dummy',
    help: [
      [
        'dummy',
        'Placeholder NavBar, Footer and BottomTabBar for demos and previews',
      ],
    ],
    maxArgs: 0,
    session: true,
    run: ({ cwd }) => {
      const manifest = loadDummyManifest(cwd);

      return {
        type: 'dummy',
        data: { components: manifest.components },
        text: renderDummy(manifest),
      };
    },
  },
  {
    name: 'docs',
    help: [['docs [<topic>]', 'Guides by topic: layout, styling, figma, …']],
    maxArgs: 1,
    session: true,
    run: ({ cwd, args, command }) => {
      const manifest = loadManifest(cwd);
      const [topic] = args;

      if (!topic) {
        return {
          type: 'docs-list',
          data: { topics: manifest.docs },
          text: `${manifest.docs
            .map((doc) => `${doc.name} — ${doc.description}`)
            .join('\n')}\n\nRead one: ${command('docs <topic>')}`,
        };
      }

      const found = manifest.docs.find((doc) => doc.name === topic);
      const text = found && manifest.readDoc(found.name);

      if (!found || !text) {
        // `docs` holds the guides only: a component or a hook has its own command.
        const named = (names: Array<string>) =>
          names.find((name) => name.toLowerCase() === topic.toLowerCase());
        const component = named(
          manifest.index.components.flatMap((entry) => entry.exports),
        );
        const utility = named(
          (manifest.index.utilities ?? []).flatMap((entry) => entry.names),
        );
        const elsewhere = component
          ? ` ${component} is a component: run ${command(`component ${component}`)}.`
          : utility
            ? ` ${utility} is a hook or utility: run ${command(`utility ${utility}`)}.`
            : '';

        throw new CliError(
          'ERR_UNKNOWN_DOC',
          `No doc "${topic}" in ${manifest.index.package}@${manifest.index.version}.${elsewhere}`,
          component || utility ? [] : manifest.docs.map((doc) => doc.name),
        );
      }

      const shown = withCommandFormat(text, command);

      return {
        type: 'docs',
        data: { topic: found.name, text: shown },
        text: shown,
      };
    },
  },
  {
    name: 'search',
    help: [
      [
        'search <query>',
        'Find a component, hook, utility, token, icon or guide by need',
      ],
    ],
    session: true,
    run: ({ cwd, args, command }) => {
      if (args.length === 0) {
        throw new CliError(
          'ERR_USAGE',
          `search needs a query: ${command('search <query>')}`,
        );
      }

      const manifest = loadManifest(cwd);
      const query = args.join(' ');
      const icons = optional(() => loadIconManifest(cwd));
      const brand = optional(() => loadBrandManifest(cwd));
      const dummy = optional(() => loadDummyManifest(cwd));
      const results = [
        ...searchComponents(manifest, query),
        ...searchDocs(manifest, query),
        ...(icons ? iconSearchResults(icons, query) : []),
        ...(brand ? brandSearchResults(brand, query) : []),
        ...(dummy ? dummySearchResults(dummy, query) : []),
      ]
        .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
        .slice(0, 10);

      return {
        type: 'search',
        data: { results },
        text:
          results.length === 0
            ? renderNoMatch(query, manifest, command)
            : results
                .map(
                  (result) =>
                    `${result.name} [${result.category ?? 'other'}] — matched ${result.matched}\n  → ${command(result.command.slice(CLI_BIN.length + 1))}`,
                )
                .join('\n'),
        resultCount: results.length,
      };
    },
  },
  {
    name: 'init',
    help: [
      [
        'init [--file <path>...] [--check]',
        'Write Montage guidance into AGENTS.md / CLAUDE.md',
      ],
    ],
    options: ['file', 'check'],
    maxArgs: 0,
    // `--check` runs in CI, where nobody can sign in, and writes nothing.
    session: ({ values }) => !values.check,
    run: ({ cwd, values, invocation }) => {
      const results = init(loadManifest(cwd), cwd, {
        files: values.file,
        check: values.check,
        invocation,
      });

      return {
        type: 'init',
        data: { files: results },
        text: results
          .flatMap((result) => [
            `${result.status}: ${result.file}`,
            ...(result.note ? [`note: ${result.note}`] : []),
          ])
          .join('\n'),
      };
    },
  },
  {
    name: 'doctor',
    help: [
      ['doctor', 'Check the install: versions, manifest, agent docs, login'],
    ],
    maxArgs: 0,
    session: false,
    run: ({ cwd, command, invocation }) => {
      const checks = runDoctor(
        cwd,
        command,
        optional(() => renderAgentDocs(loadManifest(cwd), invocation)),
      );

      return {
        type: 'doctor',
        data: { checks },
        text: renderDoctor(checks),
        failed: checks.some((check) => check.status === 'fail'),
      };
    },
  },
  {
    name: 'login',
    help: [
      [
        'login | logout | whoami',
        'Sign in with your company account (required for every lookup)',
      ],
    ],
    maxArgs: 0,
    session: false,
    run: async ({ cwd, command }) => {
      const credentials = await login({
        onUrl: (url) =>
          console.error(
            `Opening the browser to sign in. If it does not open, visit:\n${url}\n`,
          ),
      });

      return {
        type: 'login',
        data: { email: credentials.email },
        text: `Signed in as ${credentials.email ?? 'unknown'}.${
          optional(() => hasAgentDocs(cwd)) === false
            ? `\n\nNext: \`${command('init')}\` writes the Montage guide for coding agents to AGENTS.md.`
            : ''
        }`,
      };
    },
  },
  {
    name: 'logout',
    help: [],
    maxArgs: 0,
    session: false,
    run: () => {
      deleteCredentials();

      return { type: 'logout', data: {}, text: 'Signed out.' };
    },
  },
  {
    name: 'whoami',
    help: [],
    maxArgs: 0,
    session: false,
    run: ({ command }) => {
      const credentials = readCredentials();

      if (!credentials) {
        throw new CliError(
          'ERR_LOGIN_REQUIRED',
          `Not signed in. Run \`${command('login')}\`.`,
        );
      }

      return {
        type: 'whoami',
        data: { email: credentials.email, authUrl: getAuthUrl() },
        text: `${credentials.email ?? 'unknown'} (${getAuthUrl()})`,
      };
    },
  },
];

const USAGE_WIDTH = 46;

const HELP = `${CLI_BIN} — look up Montage from the version installed in this project

Set up, once per project
  ${CLI_BIN} login                                  Sign in with your company account
  ${CLI_BIN} init                                   Write the Montage guide for coding agents to AGENTS.md

Usage
${COMMANDS.flatMap((command) => command.help)
  .map(
    ([usage, summary]) =>
      `  ${`${CLI_BIN} ${usage}`.padEnd(USAGE_WIDTH)} ${summary}`,
  )
  .join('\n')}

Options
  --json           Structured output: { apiVersion, type, data, meta } or { apiVersion, error }
  --detail <lvl>   brief (default) | full
  --section <t>    Only the guide sections whose title contains <t>
  --cwd <dir>      Project to read @montage-ui/core from (default: current directory)
  --check          init: exit 1 when the guidance is missing or stale, write nothing
  -v, --version
  -h, --help`;

const parse = (argv: Array<string>) => {
  try {
    const { values, positionals } = parseArgs({
      args: argv,
      allowPositionals: true,
      options: OPTIONS,
    });

    return { values: values as Values, positionals };
  } catch (error) {
    throw new CliError('ERR_USAGE', (error as Error).message);
  }
};

type Tracked = {
  credentials: Awaited<ReturnType<typeof requireSession>>;
  command: string;
  args: Array<string>;
};

const dispatch = async (
  { values, positionals }: ReturnType<typeof parse>,
  track: (tracked: Tracked) => void,
): Promise<Answer> => {
  const [name, ...args] = positionals;

  if (values.version) {
    return { type: 'version', data: { cli: cliVersion }, text: cliVersion };
  }

  if (values.help || !name) {
    return { type: 'help', data: { usage: HELP }, text: HELP };
  }

  const cwd = path.resolve(values.cwd ?? process.cwd());

  // What `init` writes is shared through the repository, so it names the
  // project's own way to run the CLI. A teammate without a global install,
  // or with another `montage` on their PATH, can still run those commands.
  const invocation = resolveInvocation(cwd);
  const command = commandFormat(resolveInvocation(cwd, isGlobalInstall()));

  const entry = COMMANDS.find((item) => item.name === name);

  if (!entry) {
    throw new CliError(
      'ERR_UNKNOWN_COMMAND',
      `Unknown command "${name}".`,
      COMMANDS.map((item) => item.name),
    );
  }

  const allowed = [...GLOBAL_OPTIONS, ...(entry.options ?? [])];
  const stray = (Object.keys(values) as Array<OptionName>).find(
    (option) => !allowed.includes(option),
  );

  if (stray) {
    throw new CliError(
      'ERR_USAGE',
      `${name} does not take --${stray}.${
        entry.options?.length
          ? ` It takes ${entry.options.map((option) => `--${option}`).join(', ')}.`
          : ''
      }`,
    );
  }

  if (entry.maxArgs !== undefined && args.length > entry.maxArgs) {
    throw new CliError(
      'ERR_USAGE',
      entry.maxArgs === 0
        ? `${name} takes no argument, got "${args[0]}".`
        : `${name} takes ${entry.maxArgs} argument, got ${args.length}.`,
    );
  }

  const detail = values.detail ?? 'brief';

  if (detail !== 'brief' && detail !== 'full') {
    throw new CliError(
      'ERR_USAGE',
      `--detail takes brief or full, got "${detail}".`,
    );
  }

  const context: Context = {
    cwd,
    args,
    values,
    detail,
    invocation,
    command,
  };
  const needsSession =
    typeof entry.session === 'function'
      ? entry.session(context)
      : entry.session;

  if (needsSession) {
    // The options a command ran with say what was asked of it: `--section` or
    // `--list` is a different lookup. A path stays out: `--file` is named only.
    const options = (entry.options ?? []).flatMap((option) => {
      const value = values[option];

      if (value === undefined || value === false) return [];

      return typeof value === 'string' ? `--${option}=${value}` : `--${option}`;
    });

    track({
      credentials: await requireSession(command),
      command: name,
      args: [...args, ...options],
    });
  }

  const answer = await entry.run(context);

  // Only a lookup: it has just read this project's core, so there is a project.
  // Not `init` itself, which needs a session too: told to a `--file` run, the
  // note would ask for what was just done, and be spent before a lookup ran.
  const notice =
    needsSession && name !== 'init' ? setupNotice(cwd, command) : undefined;

  return notice ? { ...answer, notice } : answer;
};

export type Result = {
  stdout: string;
  stderr: string;
  exitCode: number;
};

/**
 * Runs one invocation and returns what it prints, so the whole path from
 * arguments to exit code can be tested without a process.
 */
export const execute = async (argv: Array<string>): Promise<Result> => {
  // Until the arguments parse, `--json` is read from them as written, so a
  // usage error still answers in the format that was asked for.
  const terminator = argv.indexOf('--');
  let json = (terminator < 0 ? argv : argv.slice(0, terminator)).includes(
    '--json',
  );
  let tracked: Tracked | undefined;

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

  try {
    const parsed = parse(argv);

    json = Boolean(parsed.values.json);

    const answer = await dispatch(parsed, (value) => {
      tracked = value;
    });

    report('success', { resultCount: answer.resultCount });

    return {
      stdout: json
        ? JSON.stringify({
            apiVersion: API_VERSION,
            type: answer.type,
            data: answer.data,
            meta: { cli: cliVersion },
          })
        : answer.text,
      stderr: answer.notice ?? '',
      exitCode: answer.failed ? 1 : 0,
    };
  } catch (error) {
    // Anything that is not a CliError is a fault of the CLI or of the files it
    // read, not of how it was called.
    const cliError =
      error instanceof CliError
        ? error
        : new CliError('ERR_INTERNAL', (error as Error).message);

    report('failure', { errorCode: cliError.code });

    if (json) {
      return {
        stdout: JSON.stringify({
          apiVersion: API_VERSION,
          error: {
            code: cliError.code,
            message: cliError.message,
            suggestions: cliError.suggestions,
          },
        }),
        stderr: '',
        exitCode: 1,
      };
    }

    return {
      stdout: '',
      stderr: `${cliError.code}: ${cliError.message}${
        cliError.suggestions.length > 0
          ? `\nDid you mean: ${cliError.suggestions.join(', ')}`
          : ''
      }`,
      exitCode: 1,
    };
  }
};
