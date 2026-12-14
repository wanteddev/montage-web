---
name: montage
description: Montage (몬타지, Wanted Design System for Web / 원티드 디자인 시스템) is looked up through the @montage-ui/cli command. Use when building or changing UI, making a page or screen, implementing a Figma design, choosing components, icons or the Wanted logo, styling with sx or design tokens, or answering questions about Montage, in any project that depends on @montage-ui/core or mentions Montage, and when starting a new web project at Wanted that has no design system yet.
---

# montage

Montage is the design system this project builds UI with. Its components, hooks, utilities, design tokens, icons, brand marks and guides are looked up with the `@montage-ui/cli` command. The CLI reads the `@montage-ui/*` packages installed in the project, so its output describes the installed version.

Never guess a prop. Do not read the package's files in `node_modules` in place of the CLI.

## The project's Montage block comes first

`montage init` writes a Montage block for the project, between `<!-- MONTAGE:START … -->` and `<!-- MONTAGE:END -->` in `AGENTS.md` or `CLAUDE.md`. It sits in the folder of the package that depends on `@montage-ui/core` or in a folder above it, up to the repository root.

When the project has a block, first run `<run> init --check`. `<run>` is the command from the table below for the package manager the project uses now, which may no longer be the one the block was written with. Run it from the folder of the package that depends on `@montage-ui/core`, the one you are about to change: the CLI reads the core installed for that folder, and a monorepo can hold more than one version. It needs no login and compares the nearest block with what `init` would write for that core.

- It passes: follow the block. It holds the commands, written the way this project runs them, and the rules, both for the installed version. This skill repeats neither.
- It fails with `ERR_AGENT_DOCS_STALE`: the block is older than the installed core. Run `<run> init` to rewrite the block where it is, then follow it.

## When there is no block

`<run>` stands for the command that starts the CLI in this project:

| The project uses | CLI installed in the project | CLI not installed                         |
| ---------------- | ---------------------------- | ----------------------------------------- |
| pnpm             | `pnpm exec montage`          | `pnpm dlx @montage-ui/cli@<core version>` |
| yarn             | `yarn montage`               | `npx @montage-ui/cli@<core version>`      |
| npm              | `npx @montage-ui/cli`        | `npx @montage-ui/cli@<core version>`      |
| bun              | `bunx @montage-ui/cli`       | `bunx @montage-ui/cli@<core version>`     |

Never run `npx montage`. The bare name `montage` is an unrelated package on the npm registry, and npx fetches it whenever the CLI is not installed in the project.

Work from the folder of the package that depends on `@montage-ui/core`.

1. Check the installed `@montage-ui/core` version. The CLI needs 4.5.0 or later, and a 4.5.0 prerelease such as `4.5.0-alpha.0` counts. If core is older, stop and tell the user: no CLI version matches it, and core has to be upgraded first. If no core is installed at all, go to "When the project does not use Montage yet" below.
2. Ask the user before you set the project up. Setup adds a dev dependency and writes to `AGENTS.md` or `CLAUDE.md`.
3. Add `@montage-ui/cli` as a dev dependency at the same version as core, pinned exactly when core is.
4. Run `<run> init`, then follow the block it writes.

If the user declines, use the "CLI not installed" form of `<run>`. `<run> --help` lists the commands and `<run> docs rules` prints the rules. Read both before you build.

## When the project does not use Montage yet

A project with no `@montage-ui/core` installed, a new one included, has nothing for the CLI to read: every lookup fails with `ERR_CORE_NOT_FOUND`, also from a `montage` installed for the computer. Montage goes into the project first.

A `package.json` without core does not prove that. In a monorepo core can be installed in a folder above the package, such as the workspace root, and the CLI reads it from there. Look for `node_modules/@montage-ui/core/package.json` in the folder of the package you are about to change and in each folder above it, up to the repository root. That is where the CLI looks, and the check needs no CLI. When one exists, do not install another: declare its version in the package if it needs to import Montage, then continue with "When there is no block".

Montage is for React. When there is no project at all, create the React project the user asked for, then continue here.

1. Ask the user before you add Montage. It adds dependencies and sets the look of every screen.
2. Pick the version with `npm view @montage-ui/core dist-tags`. Use `latest` when it is 4.5.0 or later, and the `alpha` tag while `latest` is still older.
3. With the project's package manager, add `@montage-ui/core` at that exact version, and `@montage-ui/cli` at the same version as a dev dependency.
4. Run `<run> docs getting-started` and follow it. It names the other packages to install and the provider setup for the framework. Its install commands carry no version, and a bare install takes the `latest` tag: install every `@montage-ui/*` package it names at the exact version of core, and do not install core again.
5. Run `<run> init`, then follow the block it writes.

Do this also when the user reaches the CLI through a global install. The project's own copy is what a teammate, CI and the block's commands run.

## When something fails

- `ERR_LOGIN_REQUIRED`: every lookup, and `init`, needs a signed-in company account. Stop and ask the user to run `<run> login`. Do not run it yourself: it opens a browser and waits for them.
- Any other error: its message says what to do. When it does not, run `<run> doctor`. It needs no login and prints a fix for each problem.

While a command is failing, do not fall back to guessing props or reading `node_modules`. Report the failure and wait.
