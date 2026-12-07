import { spawn } from 'node:child_process';
import path from 'node:path';

import type { Credentials } from './credentials';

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
    spawn(process.execPath, [path.join(__dirname, 'track-worker.js')], {
      detached: true,
      stdio: 'ignore',
      env: {
        ...process.env,
        MONTAGE_TRACK_URL: `${credentials.authUrl}/cli/track`,
        MONTAGE_TRACK_TOKEN: credentials.accessToken,
        MONTAGE_TRACK_EVENT: JSON.stringify(event),
      },
    })
      .on('error', () => {})
      .unref();
  } catch {
    // Telemetry never affects the command.
  }
};
