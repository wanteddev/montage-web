# Montage plugin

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
2. Otherwise pick the command for the project's package manager (`pnpm exec montage`, `yarn montage`, `npx @montage-ui/cli`) and run `init` once to write the block.
3. Look up components, hooks, utilities, tokens, icons, brand marks, placeholder layouts and guides with the CLI before using them.

> **Note:** The skill never runs `npx montage`. `montage` on the npm registry is a different package.

## Editing the skill

The command list and the rules in `SKILL.md` are generated, from what `montage init` writes. The command list is in `packages/cli/src/agent-text.ts` and the rules are in `docs/data/agent-guides/rules.md`. Edit those, then run:

```sh
pnpm --filter @montage-ui/cli build
pnpm --filter @montage-ui/cli run sync:skill
```

A unit test in `packages/cli` fails while the two differ. The rest of `SKILL.md` is edited by hand.
