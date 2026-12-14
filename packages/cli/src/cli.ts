import { spawnSync } from 'node:child_process';

import { findProjectCli, isGlobalInstall, workingFolder } from './global';
import { execute } from './run';

const main = async () => {
  const argv = process.argv.slice(2);

  // Installed for the computer, run in a project that installed its own: the
  // project's copy answers, so a global install never changes what it gets.
  if (isGlobalInstall()) {
    const projectCli = findProjectCli(workingFolder(argv));

    if (projectCli) {
      const { status } = spawnSync(process.execPath, [projectCli, ...argv], {
        stdio: 'inherit',
      });

      process.exitCode = status ?? 1;

      return;
    }
  }

  const { stdout, stderr, exitCode } = await execute(argv);

  if (stdout) console.log(stdout);
  if (stderr) console.error(stderr);

  process.exitCode = exitCode;
};

void main();
