/**
 * Programmatic API. The CLI and the MCP server answer through these same
 * functions, so both give one reference.
 */
export {
  getComponents,
  listComponents,
  renderComponent,
  renderComponentList,
} from './commands/component';
export {
  brandSearchResults,
  dummySearchResults,
  renderBrand,
  renderDummy,
} from './commands/brand';
export {
  iconSearchResults,
  listIcons,
  renderIconList,
  renderIconMatches,
  searchIcons,
} from './commands/icon';
export { renderAgentDocs } from './commands/init';
export {
  TOKEN_USAGE,
  getTokens,
  listTokenGroups,
  renderTokenOverview,
  renderTokens,
} from './commands/token';
export {
  getUtility,
  listUtilities,
  renderUtility,
  renderUtilityList,
} from './commands/utility';
export { RULES_DOC, renderAgentRules } from './agent-text';
export { CliError } from './errors';
export {
  loadBrandManifest,
  loadDummyManifest,
  loadIconManifest,
  loadManifest,
} from './manifest/load';
export { searchComponents, searchDocs } from './manifest/search';
export { MANIFEST_SCHEMA_VERSION } from './manifest/types';

export type { ComponentAnswer, Detail } from './commands/component';
export type { IconMatch } from './commands/icon';
export type { ErrorCode } from './errors';
export type { Manifest } from './manifest/load';
export type { SearchResult } from './manifest/search';
export { withCommandFormat } from './runner';

export type { CommandFormat } from './runner';
export type * from './manifest/types';
