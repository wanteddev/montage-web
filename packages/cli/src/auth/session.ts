import { CliError } from '../errors';
import { cliCommand } from '../runner';

import { readCredentials, writeCredentials } from './credentials';
import { AuthRejectedError, refreshCredentials } from './oauth';

import type { Credentials } from './credentials';

/** Refresh a little early so a token does not expire between check and use. */
const EXPIRY_MARGIN_MS = 60_000;

const loginRequired = (reason: string) =>
  new CliError(
    'ERR_LOGIN_REQUIRED',
    `${reason} Run \`${cliCommand('login')}\` and sign in with your company account.`,
  );

/**
 * Every lookup needs a signed-in session. An expired token is refreshed
 * silently; only a missing or refused session stops the command.
 *
 * When the server cannot be reached, a session that was signed in keeps
 * working: the lookups read local files, so being offline should not stop
 * someone who already proved who they are.
 */
export const requireSession = async (): Promise<Credentials> => {
  const credentials = readCredentials();

  if (!credentials) throw loginRequired('Not signed in.');

  if (credentials.expiresAt - EXPIRY_MARGIN_MS > Date.now()) return credentials;

  try {
    const refreshed = await refreshCredentials(credentials);

    writeCredentials(refreshed);

    return refreshed;
  } catch (error) {
    if (error instanceof AuthRejectedError) {
      throw loginRequired('Your session has expired.');
    }

    if (error instanceof CliError && error.code === 'ERR_AUTH_UNREACHABLE') {
      return credentials;
    }

    throw error;
  }
};
