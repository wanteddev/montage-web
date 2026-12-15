# `@montage-ui/cli`

[English](./README.md) | [한국어](./README.ko.md)

CLI for looking up Montage components, hooks, tokens, icons and brand assets from the terminal. It reads the manifest shipped in the `@montage-ui/*` packages installed in your project, so the output matches the installed version.

## Install

Install it in the project, once for your computer, or both. Both is the recommended setup.

| Way             | Install command               | When it fits                                                                           |
| --------------- | ----------------------------- | -------------------------------------------------------------------------------------- |
| Project install | `pnpm add -D @montage-ui/cli` | Teammates and CI run the same version, and the commands `init` writes run for everyone |
| Global install  | `npm i -g @montage-ui/cli`    | `montage` works in any folder, also for a project that did not install the CLI         |

### Project install

Install the same version as `@montage-ui/core`.

```sh
pnpm add -D @montage-ui/cli
```

Run it with your package manager.

| Package manager | Command               |
| --------------- | --------------------- |
| pnpm            | `pnpm exec montage`   |
| yarn            | `yarn montage`        |
| npm             | `npx @montage-ui/cli` |

> **Warning:** Do not run `npx montage`. `montage` on the npm registry is a different package, and npx downloads it when this CLI is not installed in the project.

Commands printed by the CLI and written by `init` already use the form for your project.

### Global install

```sh
npm i -g @montage-ui/cli
montage --version
```

- In a project that installed its own CLI, the global `montage` runs that project's CLI in its place. A global install never changes the version a project gets.
- In a project without the CLI, the global CLI reads the `@montage-ui/core` installed there. When core is newer than the global CLI, it fails with `ERR_MANIFEST_NOT_FOUND`: upgrade the global CLI.
- `init` writes the project's own command (`pnpm exec montage`, or `pnpm dlx @montage-ui/cli@<version>`) to `AGENTS.md` even when the global CLI ran it. The file is shared through the repository, and a teammate may have no global install.
- Outside a project only `login`, `logout`, `whoami` and `doctor` work. Pass `--cwd <project>` to a lookup.

> **Warning:** ImageMagick also installs an executable called `montage` (`/opt/homebrew/bin/montage` with Homebrew). On a computer with both, the one earlier in `PATH` runs. If `montage --version` prints ImageMagick and not the CLI version, use the project install commands.

### Add it to package.json scripts

With a project install, a `scripts` entry gives one name that works with every package manager. A script looks in the project's `node_modules/.bin` first, so it never reaches the other `montage` on npm or ImageMagick.

```json
{
  "scripts": {
    "montage": "montage"
  }
}
```

| Package manager | Command                               |
| --------------- | ------------------------------------- |
| pnpm            | `pnpm montage component Button`       |
| yarn            | `yarn montage component Button`       |
| npm             | `npm run montage -- component Button` |

- npm takes the arguments after `--`.
- `npm run` prints what it runs before the output. When you parse `--json`, add `--silent`: `npm run --silent montage -- component Button --json`. With pnpm it is `pnpm --silent montage …`.
- The guidance `init` writes uses the package manager's command, not the script. The script is a shortcut for typing by hand.

### First run

After installing, do two things once per project. `montage --help` starts with the same steps.

1. Sign in with `montage login`.
2. Write the guidance for coding agents with `montage init`.

A lookup in a project where `init` has not run prints a note on stderr telling you to run it. It is printed once per project and never mixes into `--json` output. `login` names the same next step when it finishes.

### Sign in

Every lookup requires a company Google account.

```sh
pnpm exec montage login    # opens the browser and prints the URL
pnpm exec montage whoami
pnpm exec montage logout
```

- The session is saved to `~/.config/montage/credentials.json` with owner-only permissions and refreshed automatically.
- A signed-in session keeps working offline.
- Sign-in uses the same OAuth server as the Montage MCP server. Set `MONTAGE_AUTH_URL` to use another server.

### Set up agent docs

Run `init` once. It writes a Montage guide for coding agents into `AGENTS.md`. It also writes to `CLAUDE.md` when that file exists and does not mention `AGENTS.md`.

```sh
pnpm exec montage init
```

- Run it again after upgrading `@montage-ui/core`. Only the Montage block is replaced.
- In a monorepo, a block in a folder above (up to the repository root) is the one `init` refreshes. Run it at the root once, or in a package to give that package its own block.
- `montage init --check` exits with code 1 when the guide is missing or outdated. It needs no login, so it runs in CI.

### Claude Code plugin (beta)

The [`montage` plugin](../../.claude-plugin/montage/README.md) works with this CLI. Its skill makes Claude Code look Montage up through the CLI whenever it builds or changes UI.

```bash
/plugin marketplace add wanteddev/montage-web
```

```bash
/plugin install montage@montage-web
```

- The skill holds no component docs. It follows the block `init` wrote, and every answer comes from the CLI.
- In a project without the block, the skill asks first, then adds the CLI as a dev dependency at core's version and runs `init`.
- The skill does not run `login`. Sign in yourself as above.

## Commands

```sh
montage component --list                 # every component, grouped by category
montage component --list --category actions
montage component Button                 # props, section titles, one example
montage component Modal --detail full    # every sub-component, guide section and example
montage component ModalContent           # a sub-component resolves to its owner
montage component Switch --section controlled   # one guide section with its examples
montage utility --list                   # hooks and style utilities
montage utility useThemeControl          # respondTo resolves to the Media guide
montage token                            # how to use tokens, and the semantic color roles
montage token foreground.neutral         # values under a path (theme path, CSS variable, light and dark)
montage token atomic.blue radius         # several paths at once
montage icon delete                      # find an icon by meaning (Korean or English), with its import line
montage icon bookmark solid              # all words must match (solid / outlined filter by style)
montage icon --list                      # every icon name
montage brand                            # the Wanted logo, with props and usage rules (symbol only: montage icon symbol)
montage search "bottom sheet"            # find a component, hook, utility, color role, icon or guide by need
montage dummy                            # placeholder NavBar, Footer and BottomTabBar for demos and previews
montage docs                             # guides by topic
montage docs layout                      # page skeleton, layout components, spacing, responsive
montage docs getting-started             # install and setup steps for a new project
montage init [--file <path>...] [--check]
montage doctor                           # check the install (see below)
```

| Option           | Meaning                                                                 |
| ---------------- | ----------------------------------------------------------------------- |
| `--json`         | Structured output (see below)                                           |
| `--detail <lvl>` | `brief` (default) or `full`                                             |
| `--section <t>`  | Only the guide sections whose title contains `<t>`                      |
| `--cwd <dir>`    | Project to read `@montage-ui/core` from. Default: the current directory |

## Doctor

`montage doctor` checks the install and prints a fix for each problem. It needs no login.

| Check             | Result | Condition                                                                                         |
| ----------------- | ------ | ------------------------------------------------------------------------------------------------- |
| `core`            | fail   | `@montage-ui/core` is not installed                                                               |
| `manifest`        | fail   | The installed core ships no manifest (earlier than 4.5.0), or a schema newer than the CLI reads   |
| `manifest`        | warn   | The manifest was written for another version than the package                                     |
| `versions`        | fail   | `engine`, `theme`, `icon`, `brand`, `nextjs`, `lottie` or `dummy` is at another version than core |
| `cli`             | warn   | The CLI is not a project dependency, its bin is not linked, or it is not at core's version        |
| `package-manager` | warn   | Lockfiles of more than one package manager                                                        |
| `agent-docs`      | warn   | No Montage block, an incomplete one, or one that differs from what `init` would write now         |
| `login`           | warn   | Not signed in                                                                                     |

The exit code is 1 when a check fails. Warnings do not change it.

## JSON output

Every command accepts `--json`.

```jsonc
// success
{ "apiVersion": 1, "type": "component", "data": { … }, "meta": { "cli": "4.4.0" } }
// failure, exit code 1
{ "apiVersion": 1, "error": { "code": "ERR_UNKNOWN_COMPONENT", "message": "…", "suggestions": ["Button"] } }
```

Error codes are never renamed or reused.

| Code                          | When                                                               |
| ----------------------------- | ------------------------------------------------------------------ |
| `ERR_USAGE`                   | A flag or argument is missing or invalid                           |
| `ERR_UNKNOWN_COMMAND`         | The command does not exist                                         |
| `ERR_CORE_NOT_FOUND`          | `@montage-ui/core` is not installed in the project                 |
| `ERR_MANIFEST_NOT_FOUND`      | The installed core predates the manifest, or is newer than the CLI |
| `ERR_UNKNOWN_COMPONENT`       | No component or sub-component has that name                        |
| `ERR_UNKNOWN_UTILITY`         | No hook or utility has that name                                   |
| `ERR_UNKNOWN_SECTION`         | `--section` matched no title. `suggestions` lists the titles       |
| `ERR_UNKNOWN_DOC`             | No doc has that topic. `suggestions` lists the topics              |
| `ERR_UNKNOWN_TOKEN`           | No token or token group matches. `suggestions` lists close groups  |
| `ERR_ICON_PACKAGE_NOT_FOUND`  | `montage icon` ran where `@montage-ui/icon` is not installed       |
| `ERR_DUMMY_PACKAGE_NOT_FOUND` | `montage dummy` ran where `@montage-ui/dummy` is not installed     |
| `ERR_INTERNAL`                | A file the CLI read is broken, or the CLI itself failed            |
| `ERR_BRAND_PACKAGE_NOT_FOUND` | `montage brand` ran where `@montage-ui/brand` is not installed     |
| `ERR_AGENT_DOCS_STALE`        | `init --check` found a missing or outdated guide                   |
| `ERR_LOGIN_REQUIRED`          | Not signed in, or the session was refused. Run `montage login`     |
| `ERR_LOGIN_FAILED`            | The browser sign-in was cancelled, timed out or rejected           |
| `ERR_AUTH_UNREACHABLE`        | `montage login` could not reach the sign-in server                 |

## Usage reporting

Each lookup sends the following to the Montage server under the signed-in account.

- Command and arguments
- Success or failure
- CLI version
- Number of results, for `search` and `icon`

A detached process sends it, so the command does not wait for it. Set `MONTAGE_TELEMETRY=0` to turn it off.

## The manifest

Each package ships its manifest under `dist/manifest`. `index.json` lists what the package has, and the files beside it hold the details. The JSON files are also importable as `<package>/manifest/*.json`. The Markdown guides are not exported; read them with `montage docs <topic>`.

| Package             | File                     | Contents                                              |
| ------------------- | ------------------------ | ----------------------------------------------------- |
| `@montage-ui/core`  | `index.json`             | List of components, hooks, utilities and token groups |
| `@montage-ui/core`  | `components/<slug>.json` | Props and guide of one component                      |
| `@montage-ui/core`  | `utilities/<slug>.json`  | Guide of one hook or utility                          |
| `@montage-ui/core`  | `tokens.json`            | Every theme value                                     |
| `@montage-ui/icon`  | `index.json`             | List of icons                                         |
| `@montage-ui/icon`  | `icons.json`             | Usage, keywords and drawing style of every icon       |
| `@montage-ui/core`  | `docs/<topic>.md`        | Guide read whole, by topic                            |
| `@montage-ui/brand` | `index.json`             | List of brand assets                                  |
| `@montage-ui/brand` | `assets/<slug>.json`     | Props, guidelines and examples of one brand asset     |
| `@montage-ui/dummy` | `index.json`             | List of placeholder layout components                 |
| `@montage-ui/dummy` | `components/<slug>.json` | Props, guidelines and examples of one component       |

Sources:

- Props: TypeScript source
- Guides: web docs
- Token values: `@montage-ui/theme`
- Usage text of semantic color groups: the data the docs page renders
- Icon descriptions: synced from Figma
- Brand and dummy descriptions and guidelines: JSDoc in the `@montage-ui/brand` and `@montage-ui/dummy` source
- Docs topics: `docs/data/agent-guides`

The types are in [`src/manifest/types.ts`](./src/manifest/types.ts).

## Programmatic API

The lookups are also exported as functions. The Montage MCP server uses them.

```ts
import { getComponents, loadManifest, renderComponent } from '@montage-ui/cli';

const manifest = loadManifest(process.cwd());
const [answer] = getComponents(manifest, ['Button']);

console.log(renderComponent(answer, manifest.index.version, 'brief'));
```
