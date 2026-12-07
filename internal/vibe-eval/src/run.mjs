import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { grade } from './grade.mjs';
import {
  createTaskProject,
  env,
  home,
  loadTasks,
  prepareBase,
} from './workspace.mjs';

const PREAMBLE = `이 프로젝트는 Vite + React + TypeScript이고 UI는 Montage 디자인 시스템(@montage-ui/core)으로 만듭니다. AGENTS.md를 먼저 읽으세요.

src/App.tsx를 수정해 아래 요구사항을 구현하세요. src/ 아래에 파일을 추가해도 됩니다. src/main.tsx, package.json, 설정 파일은 바꾸지 마세요. 화면에 보이는 문구는 요구사항에 적힌 그대로 써야 합니다.

\`pnpm typecheck\`와 \`pnpm build\`가 통과하면 끝입니다.

요구사항:
`;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    task: { type: 'string', multiple: true },
    model: { type: 'string' },
    runs: { type: 'string', default: '1' },
    'max-budget-usd': { type: 'string', default: '3' },
    run: { type: 'string' },
  },
});
const [command] = positionals;

const runId = values.run ?? new Date().toISOString().replace(/[:.]/g, '-');
const runDirectory = path.join(home, 'runs', runId);

const writeResult = (name, result) => {
  fs.mkdirSync(runDirectory, { recursive: true });
  fs.writeFileSync(
    path.join(runDirectory, `${name}.json`),
    JSON.stringify(result, null, 2),
  );
};

/**
 * Proves the harness before any agent run: each task's reference solution
 * must pass and the untouched template must fail, so a probe can neither
 * reject a correct answer nor accept an empty one.
 */
const control = async () => {
  const base = prepareBase();
  let healthy = true;

  for (const task of loadTasks(values.task)) {
    const directory = createTaskProject(
      base,
      path.join(runDirectory, `${task.id}.control`),
    );
    const negative = await grade(
      directory,
      task,
      path.join(runDirectory, `${task.id}.negative.png`),
    );

    fs.copyFileSync(task.referencePath, path.join(directory, 'src/App.tsx'));

    const positive = await grade(
      directory,
      task,
      path.join(runDirectory, `${task.id}.positive.png`),
    );
    const ok = positive.pass && !negative.probe.ok;

    healthy &&= ok;
    writeResult(`${task.id}.control`, {
      task: task.id,
      ok,
      positive,
      negative,
    });
    console.log(
      `${ok ? 'ok  ' : 'FAIL'} ${task.id}: reference ${positive.pass ? 'passes' : 'fails'}, empty app ${negative.probe.ok ? 'passes' : 'fails'}`,
    );

    if (!positive.pass) {
      console.log(
        `     ${positive.probe.error ?? positive.typecheck.output ?? positive.build.output ?? positive.probe.pageErrors.join('; ')}`,
      );
    }
  }

  console.log(`\nresults: ${runDirectory}`);
  process.exitCode = healthy ? 0 : 1;
};

/** What the transcript shows the agent did; `result` is the CLI's own summary line. */
const readTranscript = (stdout) => {
  const events = stdout
    .split('\n')
    .filter(Boolean)
    .flatMap((line) => {
      try {
        return [JSON.parse(line)];
      } catch {
        return [];
      }
    });
  const commands = events
    .filter((event) => event.type === 'assistant')
    .flatMap((event) => event.message?.content ?? [])
    .filter((block) => block.type === 'tool_use' && block.name === 'Bash')
    .map((block) => String(block.input?.command ?? ''));

  return {
    result: events.findLast((event) => event.type === 'result') ?? {},
    montageCommands: commands.filter((line) =>
      /\bmontage\s+(component|search|init)\b/.test(line),
    ),
    // Reading the package itself means the CLI did not answer the question.
    nodeModulesReads: commands.filter((line) =>
      line.includes('node_modules/@montage-ui'),
    ).length,
  };
};

const runAgent = (directory, task, transcriptPath) => {
  if (!values.model) {
    throw new Error(
      'Pin the model: --model <id>. A run is only comparable to runs of the same model.',
    );
  }

  const started = Date.now();
  const result = spawnSync(
    'claude',
    [
      '-p',
      `${PREAMBLE}${task.prompt}`,
      '--model',
      values.model,
      // Project settings only: the developer's own plugins, MCP servers and memory stay out.
      '--setting-sources',
      'project',
      '--strict-mcp-config',
      '--disable-slash-commands',
      '--no-session-persistence',
      '--tools',
      'Bash,Read,Edit,Write,Glob,Grep',
      '--allowedTools',
      'Bash,Read,Edit,Write,Glob,Grep',
      '--permission-mode',
      'acceptEdits',
      '--max-budget-usd',
      values['max-budget-usd'],
      '--output-format',
      'stream-json',
      '--verbose',
    ],
    {
      cwd: directory,
      env,
      encoding: 'utf-8',
      timeout: 15 * 60_000,
      maxBuffer: 256 * 1024 * 1024,
    },
  );

  fs.writeFileSync(transcriptPath, result.stdout ?? '');

  const transcript = readTranscript(result.stdout ?? '');

  return {
    exitCode: result.status,
    durationMs: Date.now() - started,
    turns: transcript.result.num_turns,
    costUsd: transcript.result.total_cost_usd,
    montageCommands: transcript.montageCommands,
    nodeModulesReads: transcript.nodeModulesReads,
    ...(result.status !== 0 && { stderr: String(result.stderr).slice(-2000) }),
  };
};

const evaluate = async () => {
  const base = prepareBase();
  const runs = Number(values.runs);

  for (const task of loadTasks(values.task)) {
    for (let attempt = 1; attempt <= runs; attempt++) {
      const name = `${task.id}.${attempt}`;
      const directory = createTaskProject(base, path.join(runDirectory, name));
      fs.mkdirSync(runDirectory, { recursive: true });

      const agent = runAgent(
        directory,
        task,
        path.join(runDirectory, `${name}.transcript.jsonl`),
      );
      const result = await grade(
        directory,
        task,
        path.join(runDirectory, `${name}.png`),
      );

      writeResult(name, {
        task: task.id,
        category: task.category,
        attempt,
        model: values.model,
        agent,
        ...result,
      });
      console.log(
        `${result.pass ? 'pass' : 'FAIL'} ${name} (${Math.round(agent.durationMs / 1000)}s, ${agent.montageCommands.length} montage calls)`,
      );
    }
  }

  report();
};

/** Wilson score interval: honest about how little a handful of runs says. */
const wilson = (passed, total) => {
  if (total === 0) return [0, 0];

  const z = 1.96;
  const rate = passed / total;
  const center = rate + (z * z) / (2 * total);
  const margin =
    z * Math.sqrt((rate * (1 - rate)) / total + (z * z) / (4 * total * total));
  const denominator = 1 + (z * z) / total;

  return [(center - margin) / denominator, (center + margin) / denominator];
};

const percent = (value) => `${Math.round(value * 100)}%`;

function report() {
  const results = fs
    .readdirSync(runDirectory)
    .filter((file) => file.endsWith('.json') && !file.includes('.control'))
    .map((file) =>
      JSON.parse(fs.readFileSync(path.join(runDirectory, file), 'utf-8')),
    );

  if (results.length === 0) {
    console.log(`No agent results in ${runDirectory}`);
    return;
  }

  const byTask = Map.groupBy(results, (result) => result.task);

  console.log(`\nrun ${runId} — model ${results[0].model}`);

  for (const [task, attempts] of byTask) {
    const passed = attempts.filter((result) => result.pass).length;
    const failure = attempts.find((result) => !result.pass);

    console.log(
      `  ${task}: ${passed}/${attempts.length}${
        failure
          ? ` — ${(failure.probe.error ?? failure.build.output ?? failure.typecheck.output ?? failure.probe.pageErrors[0] ?? '').split('\n')[0]}`
          : ''
      }`,
    );
  }

  const passed = results.filter((result) => result.pass).length;
  const [low, high] = wilson(passed, results.length);
  const rawElements = results.filter(
    (result) => Object.keys(result.source.rawElements).length > 0,
  ).length;
  const hexColors = results.filter(
    (result) => result.source.hexColors > 0,
  ).length;

  console.log(
    `\npass ${passed}/${results.length} (${percent(passed / results.length)}, 95% CI ${percent(low)}–${percent(high)})`,
  );
  console.log(
    `escape hatches: raw elements in ${rawElements}/${results.length} runs, hex colors in ${hexColors}/${results.length} runs`,
  );
  console.log(
    `montage CLI: used in ${results.filter((result) => result.agent.montageCommands?.length > 0).length}/${results.length} runs, package source read in ${results.filter((result) => result.agent.nodeModulesReads > 0).length}/${results.length} runs`,
  );
  console.log(`results: ${runDirectory}`);
}

const commands = { control, eval: evaluate, report };

if (!commands[command]) {
  console.error(
    'Usage: node src/run.mjs <control|eval|report> [--task <id>...] [--model <id>] [--runs <n>] [--run <id>]',
  );
  process.exitCode = 1;
} else {
  await commands[command]();
}
