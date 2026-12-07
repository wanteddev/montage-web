import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

import { getCredentialsPath, readCredentials } from './credentials';
import { login } from './login';
import { requireSession } from './session';

import type { AddressInfo } from 'node:net';

const token = (email: string) =>
  `h.${Buffer.from(JSON.stringify({ email })).toString('base64url')}.s`;

/** A stand-in for the Montage authorization server: registers, redirects, issues tokens. */
const startAuthServer = async () => {
  const state = {
    expiresIn: 3600,
    refreshStatus: 200,
    refreshes: 0,
    registered: undefined as { redirect_uris: Array<string> } | undefined,
    challenge: undefined as string | null | undefined,
  };
  const server = http.createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', 'http://localhost');
    const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    const chunks: Array<Buffer> = [];

    for await (const chunk of request) chunks.push(chunk as Buffer);

    const body = Buffer.concat(chunks).toString('utf-8');
    const json = (status: number, value: unknown) =>
      response
        .writeHead(status, { 'Content-Type': 'application/json' })
        .end(JSON.stringify(value));

    switch (url.pathname) {
      case '/.well-known/oauth-authorization-server':
        return json(200, {
          authorization_endpoint: `${origin}/authorize`,
          token_endpoint: `${origin}/token`,
          registration_endpoint: `${origin}/register`,
        });

      case '/register':
        state.registered = JSON.parse(body);

        return json(201, { client_id: 'client-1' });

      case '/authorize': {
        const redirect = new URL(url.searchParams.get('redirect_uri')!);

        state.challenge = url.searchParams.get('code_challenge');
        redirect.searchParams.set('code', 'code-1');
        redirect.searchParams.set('state', url.searchParams.get('state')!);

        return response.writeHead(302, { Location: redirect.toString() }).end();
      }

      case '/token': {
        const params = new URLSearchParams(body);

        if (params.get('grant_type') === 'refresh_token') {
          state.refreshes++;

          return state.refreshStatus === 200
            ? json(200, {
                access_token: token('refreshed@wantedlab.com'),
                expires_in: 3600,
              })
            : json(state.refreshStatus, { error: 'invalid_grant' });
        }

        return json(200, {
          access_token: token('dev@wantedlab.com'),
          expires_in: state.expiresIn,
          refresh_token: 'refresh-1',
        });
      }

      default:
        return json(404, {});
    }
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));

  return {
    state,
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    close: () => server.close(),
  };
};

/** Plays the browser: follows the sign-in URL through to the CLI's callback. */
const followRedirects = (url: string) => void fetch(url);

describe('auth', () => {
  let authServer: Awaited<ReturnType<typeof startAuthServer>>;

  beforeEach(async () => {
    authServer = await startAuthServer();
    vi.stubEnv('MONTAGE_AUTH_URL', authServer.url);
    vi.stubEnv(
      'XDG_CONFIG_HOME',
      fs.mkdtempSync(path.join(os.tmpdir(), 'montage-auth-')),
    );
  });

  afterEach(() => {
    authServer.close();
    vi.unstubAllEnvs();
  });

  it('blocks a lookup until someone signs in', async () => {
    await expect(requireSession()).rejects.toMatchObject({
      code: 'ERR_LOGIN_REQUIRED',
    });
  });

  it('signs in through the browser redirect and stores the session privately', async () => {
    const credentials = await login({ open: followRedirects });

    expect(credentials.email).toBe('dev@wantedlab.com');
    expect(authServer.state.registered?.redirect_uris[0]).toMatch(
      /^http:\/\/127\.0\.0\.1:\d+\/callback$/,
    );
    expect(authServer.state.challenge).toBeTruthy();
    expect(readCredentials()?.refreshToken).toBe('refresh-1');
    expect(fs.statSync(getCredentialsPath()).mode & 0o777).toBe(0o600);
    await expect(requireSession()).resolves.toMatchObject({
      email: 'dev@wantedlab.com',
    });
    expect(authServer.state.refreshes).toBe(0);
  });

  it('refreshes an expired session without asking again', async () => {
    authServer.state.expiresIn = 0;
    await login({ open: followRedirects });

    await expect(requireSession()).resolves.toMatchObject({
      email: 'refreshed@wantedlab.com',
      refreshToken: 'refresh-1',
    });
    expect(readCredentials()?.email).toBe('refreshed@wantedlab.com');
  });

  it('asks to sign in again when the server refuses the refresh', async () => {
    authServer.state.expiresIn = 0;
    authServer.state.refreshStatus = 400;
    await login({ open: followRedirects });

    await expect(requireSession()).rejects.toMatchObject({
      code: 'ERR_LOGIN_REQUIRED',
    });
  });

  it('keeps a signed-in session working when the server is failing', async () => {
    authServer.state.expiresIn = 0;
    authServer.state.refreshStatus = 503;
    await login({ open: followRedirects });

    await expect(requireSession()).resolves.toMatchObject({
      email: 'dev@wantedlab.com',
    });
  });

  it('keeps a signed-in session working when the server is unreachable', async () => {
    authServer.state.expiresIn = 0;
    await login({ open: followRedirects });
    authServer.close();

    await expect(requireSession()).resolves.toMatchObject({
      email: 'dev@wantedlab.com',
    });
  });

  it('ignores a session issued by another server', async () => {
    await login({ open: followRedirects });
    vi.stubEnv('MONTAGE_AUTH_URL', 'http://127.0.0.1:9');

    expect(readCredentials()).toBeUndefined();
  });

  it('rejects a callback whose state does not match', async () => {
    await expect(
      login({
        open: (url) => {
          const redirect = new URL(
            new URL(url).searchParams.get('redirect_uri')!,
          );

          redirect.searchParams.set('code', 'stolen');
          redirect.searchParams.set('state', 'wrong');
          void fetch(redirect);
        },
      }),
    ).rejects.toMatchObject({ code: 'ERR_LOGIN_FAILED' });
    expect(readCredentials()).toBeUndefined();
  });
});
