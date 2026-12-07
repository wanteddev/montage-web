---
name: montage
description: Montage (Wanted Design System for Web) is looked up through the @montage-ui/cli command. Use when building or changing UI, choosing components, styling with sx or design tokens, or answering questions about Montage, in any project that depends on @montage-ui/core.
---

# montage

Montage is the design system this project builds UI with. Its components, hooks, utilities, design tokens, icons and brand marks are looked up with the `@montage-ui/cli` command, which reads the `@montage-ui/core` installed in the project. The answer is the installed version's, not the latest docs site's. Never guess a prop, and do not read the package's files instead.

## 1. Find how to run the CLI

**If `AGENTS.md` or `CLAUDE.md` has a Montage block** (between `<!-- MONTAGE:START … -->` and `<!-- MONTAGE:END -->`), follow that block. It was written for this project and its commands already start the right way. Skip to step 3.

**Otherwise**, the command depends on the project's package manager. Below, `<run>` stands for:

| Package manager | `<run>`               |
| --------------- | --------------------- |
| pnpm            | `pnpm exec montage`   |
| yarn            | `yarn montage`        |
| npm             | `npx @montage-ui/cli` |

Never run `npx montage`. The bare name `montage` is an unrelated package on the npm registry, and npx fetches it whenever the CLI is not installed in the project. Commands the CLI prints already start the right way; copy them as printed.

## 2. Set the project up once

Do this when the project has `@montage-ui/core` but no Montage block.

1. Add the CLI as a dev dependency at the same version as `@montage-ui/core`, pinned exactly when core is.
2. Run `<run> init`. It writes the Montage block into `AGENTS.md` (and `CLAUDE.md` when that file exists and does not import `AGENTS.md`).
3. Follow the block from then on.

Ask before adding a dependency to a project the user did not ask you to set up.

## 3. Look things up

```bash
<run> search "<what you need>"                # a component, hook, utility, token or icon, by need
<run> component --list                        # every component, grouped by category
<run> component <Name>                        # props, section titles, one example
<run> component <Name> --section "<title>"    # one guide section with its examples
<run> component <Name> --detail full          # every sub-component, section and example
<run> utility --list                          # hooks and style utilities
<run> utility <name>
<run> token                                   # how to use tokens, and the semantic color roles
<run> token <path>                            # values under a path, e.g. foreground.neutral
<run> icon <words>                            # an icon by meaning, Korean or English, with its import line
<run> brand                                   # the Wanted logo, with the rules for using it
<run> docs getting-started                    # install and setup steps for a new project
<run> doctor                                  # check the install when something does not work
```

Add `--json` for structured output. Start with `search` when you do not know the name. Look up the parent component (`Modal`, `Card`, `Tab`): its answer lists the sub-components it is composed from.

## 4. When a command fails

| Error                                                       | What to do                                                                                                                        |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `ERR_LOGIN_REQUIRED`                                        | Stop and ask the user to run `<run> login`, which opens a browser for the company account. Continue once they have.               |
| `ERR_CORE_NOT_FOUND`                                        | `@montage-ui/core` is not installed here. Run from the package that depends on it, or pass `--cwd <dir>`.                         |
| `ERR_MANIFEST_NOT_FOUND`                                    | The installed core is older than 4.5.0 and ships no manifest. Tell the user; the CLI cannot answer for it until core is upgraded. |
| `ERR_ICON_PACKAGE_NOT_FOUND`, `ERR_BRAND_PACKAGE_NOT_FOUND` | The project does not install `@montage-ui/icon` or `@montage-ui/brand`. Ask before adding it, at the same version as core.        |
| `ERR_UNKNOWN_COMPONENT`                                     | Read the suggestions in the error, or run `search`.                                                                               |

For any other failure, run `<run> doctor`. It checks versions, the manifest, the agent docs and the login, and prints a fix for each problem.

## 5. Rules

- Use a Montage component before a raw element: `Button` not `<button>`, `Typography` not `<p>`/`<h1>`, `FlexBox`/`Grid` for layout, `TextField` not `<input>`.
- Props first (`size`, `color`, `variant`), `sx` only when no prop covers it.
- Colors are semantic tokens: `theme.semantic.*` inside an `sx` callback, or the CSS variable where there is no theme object. No raw hex values.
- Icons come from `@montage-ui/icon`. Find one with `<run> icon <words>` before you draw or import another.
- The Wanted logo comes from `<run> brand`, and the symbol mark alone from `<run> icon symbol`. Use them as they are: no recoloring, redrawing or cropping.
- Before you finish, check that every component and prop you used appears in `<run> component <Name>` output for this project.
