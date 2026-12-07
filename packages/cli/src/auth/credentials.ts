import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const DEFAULT_AUTH_URL = 'https://montage.wanted.co.kr';

/** `MONTAGE_AUTH_URL` points the CLI at another server, e.g. one run locally. */
export const getAuthUrl = () =>
  (process.env.MONTAGE_AUTH_URL ?? DEFAULT_AUTH_URL).replace(/\/+$/, '');

export type Credentials = {
  /** The server that issued the tokens; credentials for another server are ignored. */
  authUrl: string;
  clientId: string;
  accessToken: string;
  refreshToken?: string;
  /** Epoch milliseconds. */
  expiresAt: number;
  email?: string;
};

export const getCredentialsPath = () =>
  path.join(
    process.env.XDG_CONFIG_HOME ?? path.join(os.homedir(), '.config'),
    'montage',
    'credentials.json',
  );

export const readCredentials = (): Credentials | undefined => {
  try {
    const credentials: Credentials = JSON.parse(
      fs.readFileSync(getCredentialsPath(), 'utf-8'),
    );

    return credentials.authUrl === getAuthUrl() ? credentials : undefined;
  } catch {
    return undefined;
  }
};

export const writeCredentials = (credentials: Credentials) => {
  const file = getCredentialsPath();

  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  fs.writeFileSync(file, JSON.stringify(credentials, null, 2), { mode: 0o600 });
  // `mode` only applies when the file is created.
  fs.chmodSync(file, 0o600);
};

export const deleteCredentials = () => {
  fs.rmSync(getCredentialsPath(), { force: true });
};

/** Reads a claim from a JWT without verifying it; the server is what verifies. */
export const readTokenClaim = (token: string, claim: string) => {
  try {
    const payload: Record<string, unknown> = JSON.parse(
      Buffer.from(token.split('.')[1] ?? '', 'base64url').toString('utf-8'),
    );
    const value = payload[claim];

    return typeof value === 'string' ? value : undefined;
  } catch {
    return undefined;
  }
};
