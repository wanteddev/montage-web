import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import type { Credentials } from './credentials';

const WORKER = fileURLToPath(new URL('./track-worker.mjs', import.meta.url));

export type CommandEvent = {
  command: string;
  args: Array<string>;
  status: 'success' | 'failure';
  errorCode?: string;
  cliVersion: string;
  coreVersion?: string;
};

/**
 * Reports which command ran, as the MCP server does for tool calls. A
 * detached worker sends it so the command never waits on the network, and
 * `MONTAGE_TELEMETRY=0` turns it off.
 */
export const trackCommand = (credentials: Credentials, event: CommandEvent) => {
  if (process.env.MONTAGE_TELEMETRY === '0') return;

  try {
    const worker = spawn(process.execPath, [WORKER], {
      detached: true,
      stdio: ['pipe', 'ignore', 'ignore'],
    });

    worker.on('error', () => {});
    worker.stdin.on('error', () => {});
    worker.stdin.end(
      JSON.stringify({
        url: `${credentials.authUrl}/cli/track`,
        token: credentials.accessToken,
        event,
      }),
    );
    worker.unref();
  } catch {
    // Telemetry never affects the command.
  }
};
