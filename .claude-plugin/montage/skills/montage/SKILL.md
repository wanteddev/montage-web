---
name: montage
description: Montage (몬타지, Wanted Design System for Web / 원티드 디자인 시스템) is looked up through the @montage-ui/cli command. Use when building or changing UI, making a page or screen, implementing a Figma design, choosing components, icons or the Wanted logo, styling with sx or design tokens, or answering questions about Montage, in any project that depends on @montage-ui/core or mentions Montage.
---

# montage

Montage is the design system this project builds UI with. Its components, hooks, utilities, design tokens, icons, brand marks and guides are looked up with the `@montage-ui/cli` command. The CLI reads the `@montage-ui/*` packages installed in the project, so its output describes the installed version.

Never guess a prop. Do not read the package's files in `node_modules` in place of the CLI.

## 1. Find how to run the CLI

`<run>` below stands for the command that starts the CLI in this project:

| The project uses | CLI installed in the project | CLI not installed                         |
| ---------------- | ---------------------------- | ----------------------------------------- |
| pnpm             | `pnpm exec montage`          | `pnpm dlx @montage-ui/cli@<core version>` |
| yarn             | `yarn montage`               | `npx @montage-ui/cli@<core version>`      |
| npm              | `npx @montage-ui/cli`        | `npx @montage-ui/cli@<core version>`      |
| bun              | `bunx @montage-ui/cli`       | `bunx @montage-ui/cli@<core version>`     |

Never run `npx montage`. The bare name `montage` is an unrelated package on the npm registry, and npx fetches it whenever the CLI is not installed in the project.

Commands the CLI prints, in hints and in errors, already start the right way. Copy them as printed.

## 2. Check the project's Montage block

`montage init` writes a Montage block for the project. It sits between `<!-- MONTAGE:START … -->` and `<!-- MONTAGE:END -->` in `AGENTS.md` or `CLAUDE.md`, in the folder of the package that depends on `@montage-ui/core` or in a folder above it, up to the repository root.

Run the commands of this step from the folder of the package that depends on `@montage-ui/core`. `init` and `init --check` find the block from there, in that folder or above, and work on the nearest one.

First check the installed `@montage-ui/core` version. The CLI needs 4.5.0 or later, and a 4.5.0 prerelease such as `4.5.0-alpha.0` counts. If core is older (4.4.x or below), stop and tell the user. No CLI version matches it, and core has to be upgraded first.

Then:

- **A block exists.** Run `<run> init --check`. It needs no login and compares the nearest block with what `init` would write now, so it catches a core upgrade and a change of package manager alike.
  - It passes: follow the block and go to step 3. Its commands already start the right way for the project.
  - It fails with `ERR_AGENT_DOCS_STALE`: run `<run> init` to rewrite that block where it is, then follow it.
- **There is no block.** Set the project up:
  1. Ask the user first. Setup adds a dev dependency and writes to `AGENTS.md` or `CLAUDE.md`. If they decline, use the "CLI not installed" form of `<run>` and go to step 3.
  2. Add `@montage-ui/cli` as a dev dependency at the same version as core, pinned exactly when core is.
  3. Run `<run> init`. It writes the block into `AGENTS.md`, and into a `CLAUDE.md` the project already has unless that file points to `AGENTS.md`. It creates no `CLAUDE.md`.
  4. Follow the block from then on.

`<run> init` needs a signed-in session (see step 4).

## 3. Look things up, then build

1. Find what exists: `<run> search "<what you need>"` when you do not know the name, or `<run> component --list`.
2. Read it before you use it: `<run> component <Name>`.
3. Write the code.
4. Check your work against the rules in step 5.

<!-- GENERATED:commands from packages/cli/src/agent-text.ts, edit there -->

```bash
<run> search "<what you need>"              # a component, hook, utility, token or icon, by need
<run> component --list                      # every component, grouped by category
<run> component <Name>                      # props, section titles, one example
<run> component <Name> --section "<title>"  # one guide section with its examples
<run> component <Name> --detail full        # every sub-component, section and example
<run> utility --list                        # hooks and style utilities (theme control, media queries, …)
<run> utility <name>                        # one hook or utility
<run> token                                 # how to use tokens, and the semantic color roles
<run> token <path>                          # values under a path, e.g. foreground.neutral
<run> icon <words>                          # an icon by meaning, Korean or English, with its import line
<run> brand                                 # the Wanted logo, with the rules for using it
<run> dummy                                 # placeholder NavBar, Footer and BottomTabBar for demos and previews
<run> docs                                  # guides by topic
<run> docs layout                           # page skeleton, layout components, spacing, responsive
<run> docs styling                          # sx and style files, colors, opacity, shadows, typography
<run> docs figma                            # rules for implementing a Figma design
<run> docs getting-started                  # install and setup steps for a new project
```

<!-- /GENERATED:commands -->

- Add `--json` for structured output.

## 4. When a command fails

| Error                                                                                      | What to do                                                                                                                                            |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ERR_LOGIN_REQUIRED`                                                                       | Stop and ask the user to run `<run> login`. Do not run it yourself: it opens a browser and waits for them. Continue once they have signed in.         |
| `ERR_LOGIN_FAILED`, `ERR_AUTH_UNREACHABLE`                                                 | Tell the user. The sign-in was cancelled, timed out, or the sign-in server could not be reached.                                                      |
| `ERR_CORE_NOT_FOUND`                                                                       | `@montage-ui/core` is not installed here. In a monorepo the error lists the packages that depend on it as `--cwd` values. Run again with one of them. |
| `ERR_MANIFEST_NOT_FOUND`                                                                   | A package is too old to have a manifest, or the CLI is older than the package. The message names what to upgrade. Pass it on to the user.             |
| `ERR_ICON_PACKAGE_NOT_FOUND`, `ERR_BRAND_PACKAGE_NOT_FOUND`, `ERR_DUMMY_PACKAGE_NOT_FOUND` | The project does not install that package. Ask before adding it, at the same version as core.                                                         |
| `ERR_UNKNOWN_*`                                                                            | The error lists the closest names. Pick from them, or run `search`.                                                                                   |
| `ERR_USAGE`                                                                                | The message says which option or argument the command does not take.                                                                                  |

For anything else, run `<run> doctor`. It needs no login. It checks versions, the manifest, the agent docs and the login, and prints a fix for each problem.

While a command is failing, do not fall back to guessing props or reading `node_modules`. Report the failure and wait.

## 5. Rules

<!-- GENERATED:rules from docs/data/agent-guides/rules.md, edit there -->

- Use a Montage component before a raw element: `Button` not `<button>`, `Typography` not `<p>`/`<h1>`, `FlexBox`/`Grid` for layout, `TextField` not `<input>`.
- Look up the parent component (`Modal`, `Card`, `Tab`). Its answer lists the sub-components it is composed from.
- `<run> search` matches words, not sentences. Search with one or two words, in Korean or English, and when it finds nothing try the English name of the pattern (dropdown, dialog, tooltip) or `<run> component --list`.
- Props first (`size`, `color`, `variant`), `sx` only when no prop covers it.
- Put form inputs (`Checkbox`, `RadioGroup`, `TextField`, `Select`, `Switch`) in a `FormControl` for the label, the error message and the control state. Read `<run> component FormControl` first.
- Colors are semantic tokens: `theme.semantic.*` inside an `sx` callback, or the CSS variable where there is no theme object. No raw hex values. `<run> token` lists the roles.
- Spacing is written in px.
- Icons come from `@montage-ui/icon`. Find one with `<run> icon <words>` before you draw or import another. It matches every word you give, so search with one or two.
- The Wanted logo comes from `<run> brand`, and the symbol mark alone from `<run> icon symbol`. Use them as they are: no recoloring, redrawing or cropping.
- `<run> dummy` components are for demos and previews only, never for production code.
- Read `<run> docs layout` before you lay out a page, and `<run> docs figma` before you implement a Figma design.
- Before you finish, re-read each file you wrote. Every component and prop you used appears in `<run> component <Name>` output for this project, and no raw element or hex value stands where a component or token exists.

<!-- /GENERATED:rules -->
