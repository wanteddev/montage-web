# Montage plugin (beta)

[English](./README.md) | [한국어](./README.ko.md)

Claude Code plugin with one skill. The skill makes a coding agent look up Montage (Wanted Design System for Web) with the [`@montage-ui/cli`](../../packages/cli/README.md) command, which reads the `@montage-ui/core` installed in the project.

## Install

```bash
/plugin marketplace add wanteddev/montage-web
```

```bash
/plugin install montage@montage-web
```

## Requirements

- `@montage-ui/core` 4.5.0 or later in the project. Earlier versions do not include the manifest.
- `@montage-ui/cli` as a dev dependency, at the same version as core.
- A `@wantedlab.com` Google account. Sign in once before the first lookup: `pnpm exec montage login`, `yarn montage login`, or `npx @montage-ui/cli login`.

## Skill: montage

Applies when building or changing UI in a project that depends on `@montage-ui/core`.

The skill contains no component docs and no version. It covers three things:

- When to use Montage
- How to run the CLI
- What to do when a command fails

**Workflow:**

1. Follow the Montage block in `AGENTS.md` / `CLAUDE.md` when the project has one.
2. When no `@montage-ui/core` is installed for the project yet, a new project included, ask the user, install core and the CLI at the same version, follow `docs getting-started`, then run `init`. The guide's install commands carry no version: every `@montage-ui/*` package it names is installed at the version of core, and core is not installed again.
3. When core is installed but there is no block, pick the command for the project's package manager (`pnpm exec montage`, `yarn montage`, `npx @montage-ui/cli`) and run `init` once to write the block.
4. Look up components, hooks, utilities, tokens, icons, brand marks, placeholder layouts and guides with the CLI before using them.

> **Note:** The skill never runs `npx montage`. `montage` on the npm registry is a different package.

## Editing the skill

`SKILL.md` is written by hand. It holds no command list and no rules: those are in the block `montage init` writes, from `packages/cli/src/agent-text.ts` and `docs/data/agent-guides/rules.md`.
