/**
 * Shape of the manifests `@montage-ui/core`, `@montage-ui/icon` and
 * `@montage-ui/brand` ship in `dist/manifest`. Each starts at `index.json`,
 * which lists what the package has, and keeps the details in files beside it.
 * The generator (`scripts/api-generator`) writes them and the CLI reads them
 * from the packages the project installs, so answers match the installed
 * version.
 */
export const MANIFEST_SCHEMA_VERSION = 1;

export type ManifestProp = {
  name: string;
  type: string;
  required: boolean;
  description?: string;
  defaultValue?: string;
};

export type ManifestExport = {
  name: string;
  props: Array<ManifestProp>;
};

export type ManifestSection = {
  title: string;
  level: number;
  text: string;
  examples: Array<string>;
};

export type ManifestGuide = {
  slug: string;
  title: string;
  category: string;
  description?: string;
  /** Docs path relative to the versioned docs base URL. */
  path: string;
  /** Words the guide is found by besides its title, in Korean and English. */
  keywords?: Array<string>;
  sections: Array<ManifestSection>;
};

export type ManifestComponent = {
  schemaVersion: number;
  name: string;
  slug: string;
  package: string;
  category?: string;
  description?: string;
  exports: Array<ManifestExport>;
  guides: Array<ManifestGuide>;
};

export type ManifestUtilityKind = 'hook' | 'utility';

/** A hook or style utility: documented by a guide, with no prop table. */
export type ManifestUtility = {
  schemaVersion: number;
  name: string;
  slug: string;
  kind: ManifestUtilityKind;
  package: string;
  description?: string;
  /** Docs path relative to the versioned docs base URL. */
  path: string;
  /** Every identifier the guide documents, e.g. Media covers `respondTo`. */
  names: Array<string>;
  keywords?: Array<string>;
  sections: Array<ManifestSection>;
};

export type ManifestUtilityEntry = {
  name: string;
  slug: string;
  kind: ManifestUtilityKind;
  description?: string;
  names: Array<string>;
  keywords?: Array<string>;
};

export type ManifestToken = {
  /** Path inside the theme object, e.g. `semantic.foreground.neutral.primary`. */
  path: string;
  /** Absent for values core does not publish as a CSS variable, e.g. breakpoints. */
  cssVariable?: string;
  light: string;
  /** Present only when the dark theme resolves to a different value. */
  dark?: string;
};

export type ManifestTokenGroup = {
  /** The path the tokens share, e.g. `semantic.foreground.neutral`. */
  path: string;
  kind: 'color' | 'scale';
  title?: string;
  /** When to use this group; semantic color groups have one. */
  description?: string;
  tokens: Array<ManifestToken>;
};

export type ManifestTokens = {
  schemaVersion: number;
  groups: Array<ManifestTokenGroup>;
};

export type ManifestTokenGroupEntry = Omit<ManifestTokenGroup, 'tokens'> & {
  count: number;
};

export type ManifestIcon = {
  /** The export name, e.g. `IconTrash`. */
  name: string;
  /** When to use the icon. */
  description?: string;
  /** Words the icon is found by, in Korean and English. */
  keywords: Array<string>;
  /** How it is drawn, e.g. `Outlined` or `Solid`. */
  style?: string;
};

export type ManifestIconEntry = Pick<ManifestIcon, 'name' | 'style'>;

/** `@montage-ui/icon/dist/manifest/index.json`: every icon by name. */
export type ManifestIconIndex = {
  schemaVersion: number;
  version: string;
  package: string;
  icons: Array<ManifestIconEntry>;
};

/** `@montage-ui/icon/dist/manifest/icons.json`: what a search reads. */
export type ManifestIconDetails = {
  schemaVersion: number;
  icons: Array<ManifestIcon>;
};

/** The icon manifest as the CLI holds it: the index joined with its details. */
export type ManifestIcons = Omit<ManifestIconIndex, 'icons'> & {
  icons: Array<ManifestIcon>;
};

/**
 * A component documented in its own JSDoc, as the brand and dummy packages
 * ship it in `dist/manifest/<collection>/<slug>.json`.
 */
export type ManifestDocumentedComponent = {
  schemaVersion: number;
  name: string;
  slug: string;
  description: string;
  /** What must hold wherever it is used. */
  guidelines: Array<string>;
  examples: Array<string>;
  props: Array<ManifestProp>;
};

export type ManifestDocumentedEntry = Pick<
  ManifestDocumentedComponent,
  'name' | 'slug' | 'description'
>;

type PackageIndex = {
  schemaVersion: number;
  version: string;
  package: string;
};

export type ManifestBrandAsset = ManifestDocumentedComponent;

/** `@montage-ui/brand/dist/manifest/index.json`: every brand asset by name. */
export type ManifestBrandIndex = PackageIndex & {
  assets: Array<ManifestDocumentedEntry>;
};

/** The brand manifest as the CLI holds it: the index joined with each asset's file. */
export type ManifestBrand = PackageIndex & {
  assets: Array<ManifestBrandAsset>;
};

/** `@montage-ui/dummy/dist/manifest/index.json`: every placeholder layout component by name. */
export type ManifestDummyIndex = PackageIndex & {
  components: Array<ManifestDocumentedEntry>;
};

/** The dummy manifest as the CLI holds it: the index joined with each component's file. */
export type ManifestDummy = PackageIndex & {
  components: Array<ManifestDocumentedComponent>;
};

/** A guide read whole, shipped as `dist/manifest/docs/<name>.md`. */
export type ManifestDocEntry = {
  name: string;
  description: string;
  /** Words a search finds the guide by. Absent in a manifest written before they were added. */
  keywords?: Array<string>;
};

export type ManifestIndexEntry = {
  name: string;
  slug: string;
  category?: string;
  description?: string;
  exports: Array<string>;
  /** The keywords of every guide the component owns. */
  keywords?: Array<string>;
};

export type ManifestIndex = {
  schemaVersion: number;
  version: string;
  package: string;
  components: Array<ManifestIndexEntry>;
  /** Absent in a manifest written before utilities were added. */
  utilities?: Array<ManifestUtilityEntry>;
  /** Absent in a manifest written before tokens were added. */
  tokens?: Array<ManifestTokenGroupEntry>;
  /** Absent in a manifest written before docs were added. */
  docs?: Array<ManifestDocEntry>;
};
