/**
 * Stable error codes. Agents branch on these, so a code is never renamed or
 * reused once released.
 */
export type ErrorCode =
  | 'ERR_USAGE'
  | 'ERR_UNKNOWN_COMMAND'
  | 'ERR_CORE_NOT_FOUND'
  | 'ERR_MANIFEST_NOT_FOUND'
  | 'ERR_UNKNOWN_COMPONENT'
  | 'ERR_UNKNOWN_UTILITY'
  | 'ERR_UNKNOWN_SECTION'
  | 'ERR_UNKNOWN_TOKEN'
  | 'ERR_UNKNOWN_DOC'
  | 'ERR_ICON_PACKAGE_NOT_FOUND'
  | 'ERR_BRAND_PACKAGE_NOT_FOUND'
  | 'ERR_DUMMY_PACKAGE_NOT_FOUND'
  | 'ERR_INTERNAL'
  | 'ERR_AGENT_DOCS_STALE'
  | 'ERR_LOGIN_REQUIRED'
  | 'ERR_LOGIN_FAILED'
  | 'ERR_AUTH_UNREACHABLE';

export class CliError extends Error {
  code: ErrorCode;
  suggestions: Array<string>;

  constructor(
    code: ErrorCode,
    message: string,
    suggestions: Array<string> = [],
  ) {
    super(message);
    this.code = code;
    this.suggestions = suggestions;
  }
}
