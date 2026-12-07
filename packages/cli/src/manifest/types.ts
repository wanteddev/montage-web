/**
 * Shape of the component manifest that `@montage-ui/core` ships in
 * `dist/manifest`. The generator (`scripts/api-generator`) writes it and the
 * CLI reads it from the project's installed core, so answers always match the
 * installed version.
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
  sections: Array<ManifestSection>;
};

export type ManifestUtilityEntry = {
  name: string;
  slug: string;
  kind: ManifestUtilityKind;
  description?: string;
  names: Array<string>;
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

/** The icon manifest `@montage-ui/icon` ships in `dist/manifest/icons.json`. */
export type ManifestIcons = {
  schemaVersion: number;
  version: string;
  package: string;
  icons: Array<ManifestIcon>;
};

export type ManifestBrandAsset = {
  name: string;
  /** The package that exports it: the symbol mark ships with the icons. */
  package: string;
  description: string;
  /** What must hold wherever the asset is used. */
  guidelines: Array<string>;
  examples: Array<string>;
  /** Absent for an asset another package exports. */
  props?: Array<ManifestProp>;
};

/** The brand manifest `@montage-ui/brand` ships in `dist/manifest/brand.json`. */
export type ManifestBrand = {
  schemaVersion: number;
  version: string;
  package: string;
  assets: Array<ManifestBrandAsset>;
};

export type ManifestIndexEntry = {
  name: string;
  slug: string;
  category?: string;
  description?: string;
  exports: Array<string>;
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
};
