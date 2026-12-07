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

export type ManifestVariantOption = {
  label: string;
  /** Props that produce this option, e.g. `{ variant: 'outlined' }`. */
  props: Record<string, unknown>;
};

export type ManifestVariantAxis = {
  key: string;
  defaultValue?: string;
  options: Array<ManifestVariantOption>;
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
  variants: Array<ManifestVariantAxis>;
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
};
