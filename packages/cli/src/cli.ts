import { execute } from './run';

const main = async () => {
  const { stdout, stderr, exitCode } = await execute(process.argv.slice(2));

  if (stdout) console.log(stdout);
  if (stderr) console.error(stderr);

  process.exitCode = exitCode;
};

void main();
