# {{name}}

A monorepo with [Axle](https://axlers.dev) set up, made with `axle create` from the React Router template.

## Inside

- `apps/web`: a React Router app in framework mode, from `create-react-router`

## Shared settings

The config packages in `packages/` hold the settings every project shares: `@repo/typescript-config`, and the ones for the linter and formatter you chose. Each project depends on them and has its own small config file that extends them, so a project adds its framework's rules there or overrides a shared one. Its `lint` and `format` scripts run the linter and the formatter, if you chose them.

Where a config package has an export for React Router, the app extends that one, which ignores its build output and holds the rules its starter needs.

Libraries the apps share go in `packages/` too. `{{axle}} generate package <name>` creates one that extends the same settings. `{{axle}} generate` lists every other generator, with those of the plugins in `axle.toml`, and the [editor extensions](https://axlers.dev/docs/getting-started/editor-integration/) show them all in a form.

## Commands

```sh
{{run}} dev
{{run}} build
{{run}} typecheck
{{run}} lint
```

Each one runs the task in every package that has it, in dependency order. Axle replays a task from its cache when nothing it reads has changed. See the packages with `{{axle}} graph`, and what a command would run with `{{axle}} run build --dry`.
