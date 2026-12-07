# `@montage-ui/cli`

[English](./README.md) | [한국어](./README.ko.md)

Look up Montage components from the terminal. The CLI reads the component manifest that `@montage-ui/core` ships in `dist/manifest`, so every answer describes the version installed in your project, not the latest docs site.

It is built for people and for coding agents: the same command gives both the same reference.

## Install

```sh
pnpm add -D @montage-ui/cli
```

Sign in with your company Google account. Every lookup requires it:

```sh
pnpm exec montage login    # opens the browser; the URL is also printed
pnpm exec montage whoami
pnpm exec montage logout
```

The session is stored in `~/.config/montage/credentials.json` (readable only by you) and refreshed automatically. A signed-in session keeps working offline. Sign-in goes through the same OAuth server as the Montage MCP server; `MONTAGE_AUTH_URL` points the CLI at another one.

Then run `init` once. It writes a short Montage guide into `AGENTS.md` (and into `CLAUDE.md` when that file exists and does not import `AGENTS.md`), so an agent working in the project looks components up instead of guessing props:

```sh
pnpm exec montage init
```

Re-run it after upgrading `@montage-ui/core`; it replaces only its own block. `montage init --check` exits 1 when the guide is missing or stale, which suits CI.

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
montage token foreground.neutral         # values under a path: theme path, CSS variable, light and dark
montage token atomic.blue radius         # several paths at once
montage search "bottom sheet"            # find a component, hook, utility or color role by need
montage init [--file <path>...] [--check]
```

| Option           | Meaning                                                                 |
| ---------------- | ----------------------------------------------------------------------- |
| `--json`         | Structured output (see below)                                           |
| `--detail <lvl>` | `brief` (default) or `full`                                             |
| `--section <t>`  | Only the guide sections whose title contains `<t>`                      |
| `--cwd <dir>`    | Project to read `@montage-ui/core` from. Default: the current directory |

## JSON output

Every command accepts `--json`.

```jsonc
// success
{ "apiVersion": 1, "type": "component", "data": { … }, "meta": { "cli": "4.4.0" } }
// failure, exit code 1
{ "apiVersion": 1, "error": { "code": "ERR_UNKNOWN_COMPONENT", "message": "…", "suggestions": ["Button"] } }
```

Error codes are stable; a code is never renamed or reused.

| Code                     | When                                                               |
| ------------------------ | ------------------------------------------------------------------ |
| `ERR_USAGE`              | A flag or argument is missing or invalid                           |
| `ERR_UNKNOWN_COMMAND`    | The command does not exist                                         |
| `ERR_CORE_NOT_FOUND`     | `@montage-ui/core` is not installed in the project                 |
| `ERR_MANIFEST_NOT_FOUND` | The installed core predates the manifest, or is newer than the CLI |
| `ERR_UNKNOWN_COMPONENT`  | No component or sub-component has that name                        |
| `ERR_UNKNOWN_UTILITY`    | No hook or utility has that name                                   |
| `ERR_UNKNOWN_SECTION`    | `--section` matched no title; `suggestions` lists the titles       |
| `ERR_UNKNOWN_TOKEN`      | No token or token group matches; `suggestions` lists close groups  |
| `ERR_AGENT_DOCS_STALE`   | `init --check` found a missing or outdated guide                   |
| `ERR_LOGIN_REQUIRED`     | Not signed in, or the session was refused; run `montage login`     |
| `ERR_LOGIN_FAILED`       | The browser sign-in was cancelled, timed out or rejected           |
| `ERR_AUTH_UNREACHABLE`   | `montage login` could not reach the sign-in server                 |

## Usage reporting

Each lookup reports the command, its arguments, whether it succeeded and the CLI version to the Montage server, under the signed-in account. It is sent by a detached process, so a command never waits on it. Set `MONTAGE_TELEMETRY=0` to turn it off.

## The manifest

`@montage-ui/core` publishes `dist/manifest/index.json` and one `dist/manifest/components/<slug>.json` per component, `dist/manifest/utilities/<slug>.json` per hook or utility, and `dist/manifest/tokens.json` for every theme value, also importable as `@montage-ui/core/manifest/*.json`. Props come from the TypeScript source; guides come from the web docs. Token values come from `@montage-ui/theme`, and the usage text of each semantic color group from the same data the docs page renders. The types are in [`src/manifest/types.ts`](./src/manifest/types.ts).

## Programmatic API

The same lookups are importable, which is how the Montage MCP server answers with the CLI's output:

```ts
import { getComponents, loadManifest, renderComponent } from '@montage-ui/cli';

const manifest = loadManifest(process.cwd());
const [answer] = getComponents(manifest, ['Button']);

console.log(renderComponent(answer, manifest.index.version, 'brief'));
```
