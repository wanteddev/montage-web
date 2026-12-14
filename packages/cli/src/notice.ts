import fs from 'node:fs';
import path from 'node:path';

import { getCredentialsPath } from './auth/credentials';
import { hasAgentDocs, planAgentDocs } from './commands/init';

import type { CommandFormat } from './runner';

/** Beside the credentials: which projects were already told to run `init`. */
const getNoticesPath = () =>
  path.join(path.dirname(getCredentialsPath()), 'notices.json');

const MAX_PROJECTS = 200;

const readNoticed = (): Array<string> => {
  try {
    const { setup } = JSON.parse(
      fs.readFileSync(getNoticesPath(), 'utf-8'),
    ) as { setup?: unknown };

    return Array.isArray(setup) ? setup.map(String) : [];
  } catch {
    return [];
  }
};

/**
 * What a lookup adds, once, in a project `init` has not run in: without the
 * Montage block a coding agent has nothing telling it to look a component up.
 *
 * It is said once per project and not on every run. A person who reads the CLI
 * by hand has no use for the block, and an agent that was told and went on
 * anyway is not helped by hearing it again on each command.
 */
export const setupNotice = (cwd: string, command: CommandFormat) => {
  try {
    if (hasAgentDocs(cwd)) return undefined;

    const project = planAgentDocs(cwd).home;
    const noticed = readNoticed();

    if (noticed.includes(project)) return undefined;

    fs.mkdirSync(path.dirname(getNoticesPath()), { recursive: true });
    fs.writeFileSync(
      getNoticesPath(),
      JSON.stringify({ setup: [...noticed, project].slice(-MAX_PROJECTS) }),
    );

    return `Montage is not set up for coding agents in this project yet. Run \`${command('init')}\` once: it asks nothing and writes the Montage guide to AGENTS.md, so an agent looks a component up before it uses it. This note is shown once per project.`;
  } catch {
    // A note is never worth failing a lookup that already answered.
    return undefined;
  }
};
