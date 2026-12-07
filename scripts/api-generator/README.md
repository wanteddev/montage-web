# `@montage-ui/api-generator`

[English](./README.md) | [한국어](./README.ko.md)

Internal scripts that extract API data from source code and docs and write it as JSON.

## Scripts

| Script                 | Entry                   | Output                                  | Runs                                        |
| ---------------------- | ----------------------- | --------------------------------------- | ------------------------------------------- |
| `build`                | `src/index.ts`          | `docs/generated/api.json`, `icons.json` | `pnpm build:api`, docs `dev` and `build`    |
| `build:manifest`       | `src/manifest/index.ts` | `packages/core/dist/manifest/`          | At the end of the `@montage-ui/core` build  |
| `build:icon-manifest`  | `src/manifest/icons.ts` | `packages/icon/dist/manifest/`          | At the end of the `@montage-ui/icon` build  |
| `build:brand-manifest` | `src/manifest/brand.ts` | `packages/brand/dist/manifest/`         | At the end of the `@montage-ui/brand` build |

`docs/generated/` is not committed. The manifests are part of each package's `dist` and are published to npm.

## Flow

Each script has its own inputs and outputs.

### `build`

```mermaid
flowchart LR
  core["core and engine source"] --> build(["build"])
  icon["icon source"] --> build
  build --> api["docs/generated/api.json"] --> props["PropsTable on the docs site"]
  build --> icons["docs/generated/icons.json"] --> list["Icon list on the docs site"]
```

### `build:manifest`

```mermaid
flowchart LR
  core["core and engine source<br/>prop types"] --> manifest(["build:manifest"])
  guides["Component guides<br/>web.mdx, design.mdx"] --> manifest
  utils["Hook and utility guides<br/>*.mdx"] --> manifest
  theme["theme source<br/>token values"] --> manifest
  colors["semantic-colors.json<br/>color group usage"] --> manifest
  manifest --> out["packages/core/dist/manifest"]
```

### `build:icon-manifest`, `build:brand-manifest`

```mermaid
flowchart LR
  icon["icon source<br/>JSDoc synced from Figma"] --> iconManifest(["build:icon-manifest"]) --> iconOut["packages/icon/dist/manifest"]
  brand["brand source<br/>prop types, JSDoc"] --> brandManifest(["build:brand-manifest"]) --> brandOut["packages/brand/dist/manifest"]
```

### Where the manifests are read

```mermaid
flowchart LR
  manifests["dist/manifest of<br/>core, icon and brand"] -- "published to npm,<br/>read from node_modules" --> cli["@montage-ui/cli"]
  manifests -- "bundled into one file<br/>at build time" --> mcp["Montage MCP server"]
```

`internal/montage-mcp/scripts/bundle-manifest.mjs` does the bundling for the MCP server.

## Manifest layout

All three packages start at `dist/manifest/index.json`. `index.json` lists what the package has, and the files beside it hold the details.

| Package             | `index.json`                                          | Detail files                                                     |
| ------------------- | ----------------------------------------------------- | ---------------------------------------------------------------- |
| `@montage-ui/core`  | List of components, hooks, utilities and token groups | `components/<slug>.json`, `utilities/<slug>.json`, `tokens.json` |
| `@montage-ui/icon`  | List of icons (name, style)                           | `icons.json` (usage, keywords)                                   |
| `@montage-ui/brand` | List of brand assets (name, description)              | `assets/<slug>.json` (props, guidelines, examples)               |

A search reads the keywords of every icon at once, so the icon details stay in one file.

## Source layout

| File                        | Role                                                                                            |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `src/parser.ts`             | Opens a ts-morph project from a tsconfig and finds the exported components                      |
| `src/extractor.ts`          | Extracts a component's props, default values and JSDoc descriptions                             |
| `src/resolver.ts`           | Turns a type into the string shown in docs                                                      |
| `src/component-api.ts`      | Collects the component API of core and engine. Shared by `build` and `build:manifest`           |
| `src/icons.ts`              | Collects the exports and JSDoc of the icon package. Shared by `build` and `build:icon-manifest` |
| `src/manifest/mdx.ts`       | Splits a guide mdx into sections and examples                                                   |
| `src/manifest/tokens.ts`    | Groups theme values into token groups and derives CSS variable names                            |
| `src/manifest/brand-doc.ts` | Splits a brand component's JSDoc into description, guidelines and examples                      |

The manifest types are in [`packages/cli/src/manifest/types.ts`](../../packages/cli/src/manifest/types.ts). The generator and the CLI share them.

## Changing what a manifest says

| To change                               | Edit                                                          |
| --------------------------------------- | ------------------------------------------------------------- |
| Component props and their descriptions  | `packages/core/src/components/<slug>/types.ts`                |
| Component guides and examples           | `docs/data/components/<category>/<slug>/web.mdx`              |
| Hook and utility guides                 | `docs/data/utilities/web-utilities/<slug>.mdx`                |
| Usage text of a semantic color group    | `docs/data/foundations/semantic-colors.json`                  |
| Icon description, keywords and style    | Figma (the icon sync overwrites the JSDoc in the source)      |
| Brand asset description and usage rules | The JSDoc in `packages/brand/src/components/<slug>/index.tsx` |

### JSDoc format for a brand asset

````tsx
/**
 * The first paragraph is the description.
 *
 * @remarks
 * - Each usage rule is one guideline.
 * - A rule written over several lines is joined into one item.
 *
 * @example
 * ```tsx
 * <LogoWanted aria-label="Wanted Logo" />
 * ```
 */
const LogoWanted = forwardRef(/* … */);
````

`build:brand-manifest` fails when the description or `@remarks` is missing.

## Running

```sh
pnpm build:api                                              # docs/generated
pnpm --filter @montage-ui/api-generator run build:manifest  # after building core
pnpm vitest run scripts/api-generator                       # tests
```

`build:manifest` deletes `packages/core/dist/manifest` and writes it again. It needs core's `dist`, so run it after building core.
