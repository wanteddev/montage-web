import { spawn } from 'node:child_process';
import http from 'node:http';

import { CliError } from '../errors';

import { getAuthUrl, writeCredentials } from './credentials';
import { startAuthorization } from './oauth';

import type { Credentials } from './credentials';
import type { AddressInfo } from 'node:net';

const LOGIN_TIMEOUT_MS = 5 * 60_000;

const DONE_PAGE = (message: string) =>
  `<!doctype html><meta charset="utf-8"><title>Montage CLI</title><body style="font-family:system-ui;padding:48px"><h1>${message}</h1><p>You can close this tab and return to the terminal.</p></body>`;

const openBrowser = (url: string) => {
  const [command, ...args] =
    process.platform === 'darwin'
      ? ['open', url]
      : process.platform === 'win32'
        ? ['cmd', '/c', 'start', '', url]
        : ['xdg-open', url];

  // No browser (SSH, container) is fine: the URL is also printed.
  spawn(command!, args, { stdio: 'ignore', detached: true })
    .on('error', () => {})
    .unref();
};

export type LoginOptions = {
  /** Replaces opening the system browser; tests drive the redirect themselves. */
  open?: (url: string) => void;
  onUrl?: (url: string) => void;
  timeoutMs?: number;
};

/**
 * Signs in through the browser. The server redirects back to a loopback port
 * this process listens on, which is how a CLI receives an authorization code
 * without a client secret.
 */
export const login = async ({
  open = openBrowser,
  onUrl,
  timeoutMs = LOGIN_TIMEOUT_MS,
}: LoginOptions = {}): Promise<Credentials> => {
  const server = http.createServer();

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));

  const redirectUri = `http://127.0.0.1:${(server.address() as AddressInfo).port}/callback`;

  try {
    const authorization = await startAuthorization(getAuthUrl(), redirectUri);
    const code = new Promise<string>((resolve, reject) => {
      const timer = setTimeout(
        () =>
          reject(
            new CliError(
              'ERR_LOGIN_FAILED',
              'Timed out waiting for the browser sign-in.',
            ),
          ),
        timeoutMs,
      );

      server.on('request', (request, response) => {
        const url = new URL(request.url ?? '/', redirectUri);

        if (url.pathname !== '/callback') {
          response.writeHead(404).end();
          return;
        }

        const error = url.searchParams.get('error');
        const received = url.searchParams.get('code');
        const failure =
          error ??
          (url.searchParams.get('state') !== authorization.state
            ? 'state mismatch'
            : !received
              ? 'no code'
              : undefined);

        response
          .writeHead(failure ? 400 : 200, {
            'Content-Type': 'text/html; charset=utf-8',
          })
          .end(DONE_PAGE(failure ? 'Sign-in failed' : 'Signed in to Montage'));
        clearTimeout(timer);

        if (failure || !received) {
          reject(
            new CliError('ERR_LOGIN_FAILED', `Sign-in failed: ${failure}`),
          );
        } else {
          resolve(received);
        }
      });
    });

    onUrl?.(authorization.url);
    open(authorization.url);

    const credentials = await authorization.exchange(await code);

    writeCredentials(credentials);

    return credentials;
  } catch (error) {
    if (error instanceof CliError) throw error;

    throw new CliError('ERR_LOGIN_FAILED', (error as Error).message);
  } finally {
    server.close();
    server.closeAllConnections();
  }
};
