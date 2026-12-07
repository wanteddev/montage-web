# vibe-eval

Measures one thing: when a fresh coding agent is asked to build UI in a project that uses Montage, how often does the result work?

Each task is a prompt plus a behavioral probe. The agent gets a Vite project with the locally built `@montage-ui/*` packages installed and `montage init` already run, so the only Montage knowledge it has is `AGENTS.md` and the `montage` CLI. Grading is deterministic, with no model as judge.

A run passes when all of these hold:

1. `tsc --noEmit` passes
2. `vite build` passes
3. the task's Playwright probe passes against the built app
4. the page threw no uncaught error

How the UI was built (Montage imports, raw elements, hex colors, inline styles) is recorded as evidence and reported, but never decides pass or fail.

## Run

Build the packages first; the eval installs the tarballs of what is in `dist`.

```sh
pnpm build
pnpm -F @montage-ui/vibe-eval control                         # prove the harness, no agent
pnpm -F @montage-ui/vibe-eval eval --model <model-id>         # every task, once
pnpm -F @montage-ui/vibe-eval eval --model <model-id> --runs 5 --task login-form
pnpm -F @montage-ui/vibe-eval report --run <run-id>
```

The `montage` CLI requires a signed-in session, and the agent's project uses yours: run `montage login` once before `control` or `eval`. Lookups made by the harness and the agent are kept out of usage reporting.

`control` runs each task's `reference.tsx` (must pass) and the untouched template (must fail). Run it after changing a probe, a reference or the harness. An eval result means nothing while control is red.

`eval` runs the agent with `claude -p`. It needs the Claude Code CLI and spends real budget: `--max-budget-usd` caps each run (default 3). The model is required and pinned, because pass rates are only comparable between runs of the same model.

Work happens under the system temp directory (`MONTAGE_VIBE_EVAL_HOME` overrides it), outside this repository, so the agent's project cannot see the Montage source.

## Reading a result

The report prints passes per task, the overall pass rate with a 95% Wilson interval, how many runs used an escape hatch, and how many called the `montage` CLI or fell back to reading the package source. A handful of runs gives a wide interval; compare two variants only when their intervals separate, and raise `--runs` until they do or you run out of budget.

The intended use is A/B: change one thing (the `montage init` block, a CLI output format, a component's docs), rebuild, run the same tasks on the same model, and compare.

## Add a task

Create `tasks/<id>/` with three files:

- `task.json`: `id`, `category`, and `prompt`. State every visible string exactly; the probe finds elements by role and text.
- `probe.mjs`: default-exports `async ({ page, expect })`. Assert behavior through roles and visible text only, so any correct implementation passes. Never select by class name or `data-*`.
- `reference.tsx`: a correct `src/App.tsx`, used by `control`.

## Known limits

- The agent can run shell commands, so nothing stops it from reading outside its project. Each run's transcript is saved as `<task>.<attempt>.transcript.jsonl`, and the report counts runs that called the `montage` CLI and runs that read `node_modules/@montage-ui` directly, but nothing audits the rest.
- One agent (Claude Code) and no comparison arm. A second arm with another component library would show whether a failure is Montage's or the task's.
- Five pilot tasks: a form, an overlay, tab navigation, a paginated table and theme switching. Date pickers, selects and responsive layout are not covered.
