import crypto from 'node:crypto';

import { CliError } from '../errors';

import { readTokenClaim } from './credentials';

import type { Credentials } from './credentials';

const TIMEOUT_MS = 10_000;
const SCOPE = 'openid email profile';

type Metadata = {
  authorization_endpoint: string;
  token_endpoint: string;
  registration_endpoint: string;
};

type TokenResponse = {
  access_token: string;
  expires_in: number;
  refresh_token?: string;
};

/** The server answered and refused; distinct from not reaching it at all. */
export class AuthRejectedError extends Error {}

const request = async <T>(url: string, init?: RequestInit): Promise<T> => {
  let response: Response;

  try {
    response = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    throw new CliError(
      'ERR_AUTH_UNREACHABLE',
      `Could not reach ${new URL(url).origin}: ${(error as Error).message}`,
    );
  }

  // A server that is failing or throttling has not judged the session, so it
  // counts as unreachable rather than as a refusal.
  if (response.status >= 500 || response.status === 429) {
    throw new CliError(
      'ERR_AUTH_UNREACHABLE',
      `${new URL(url).origin} is unavailable (${response.status}). Try again shortly.`,
    );
  }

  if (!response.ok) {
    throw new AuthRejectedError(
      `${new URL(url).pathname} answered ${response.status}: ${(await response.text()).slice(0, 200)}`,
    );
  }

  return response.json() as Promise<T>;
};

const discover = (authUrl: string) =>
  request<Metadata>(`${authUrl}/.well-known/oauth-authorization-server`);

const toCredentials = (
  authUrl: string,
  clientId: string,
  tokens: TokenResponse,
  previousRefreshToken?: string,
): Credentials => ({
  authUrl,
  clientId,
  accessToken: tokens.access_token,
  refreshToken: tokens.refresh_token ?? previousRefreshToken,
  expiresAt: Date.now() + tokens.expires_in * 1000,
  email: readTokenClaim(tokens.access_token, 'email'),
});

export type AuthorizationRequest = {
  /** The URL the person opens to sign in. */
  url: string;
  state: string;
  /** Trades the code the server redirected back with for tokens. */
  exchange: (code: string) => Promise<Credentials>;
};

/**
 * Registers this CLI as a public OAuth client and prepares an authorization
 * code request with PKCE, the same flow an MCP client runs against the server.
 */
export const startAuthorization = async (
  authUrl: string,
  redirectUri: string,
): Promise<AuthorizationRequest> => {
  const metadata = await discover(authUrl);
  const { client_id: clientId } = await request<{ client_id: string }>(
    metadata.registration_endpoint,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_name: 'Montage CLI',
        redirect_uris: [redirectUri],
        grant_types: ['authorization_code', 'refresh_token'],
        response_types: ['code'],
        token_endpoint_auth_method: 'none',
      }),
    },
  );

  const verifier = crypto.randomBytes(32).toString('base64url');
  const state = crypto.randomBytes(16).toString('base64url');
  const url = new URL(metadata.authorization_endpoint);

  url.search = new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    redirect_uri: redirectUri,
    code_challenge: crypto
      .createHash('sha256')
      .update(verifier)
      .digest('base64url'),
    code_challenge_method: 'S256',
    scope: SCOPE,
    state,
  }).toString();

  return {
    url: url.toString(),
    state,
    exchange: async (code) =>
      toCredentials(
        authUrl,
        clientId,
        await request<TokenResponse>(metadata.token_endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            grant_type: 'authorization_code',
            code,
            redirect_uri: redirectUri,
            client_id: clientId,
            code_verifier: verifier,
          }),
        }),
      ),
  };
};

export const refreshCredentials = async (
  credentials: Credentials,
): Promise<Credentials> => {
  if (!credentials.refreshToken) {
    throw new AuthRejectedError('No refresh token.');
  }

  const metadata = await discover(credentials.authUrl);

  return toCredentials(
    credentials.authUrl,
    credentials.clientId,
    await request<TokenResponse>(metadata.token_endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: credentials.refreshToken,
        client_id: credentials.clientId,
      }),
    }),
    credentials.refreshToken,
  );
};
