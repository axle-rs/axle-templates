# {{name}}

A monorepo with [Axle](https://axlers.dev) set up, made with `axle create` from the Empty template.

## Inside

Nothing yet. Put apps in `apps/` and the libraries they share in `packages/`: create a folder there with a `package.json`, or run `{{axle}} generate package <name>`, then run `{{manager}} install`.

## Shared settings

The config packages in `packages/` hold the settings every project shares: `@repo/typescript-config`, and the ones for the linter and formatter you chose. Each project depends on them and has its own small config file that extends them, so a project adds its framework's rules there or overrides a shared one. Its `lint` and `format` scripts run the linter and the formatter, if you chose them.

Libraries the apps share go in `packages/` too. `{{axle}} generate package <name>` creates one that extends the same settings. `{{axle}} generate` lists every other generator, with those of the plugins in `axle.toml`, and the [editor extensions](https://axlers.dev/docs/getting-started/editor-integration/) show them all in a form.

## Commands

Add `"build": "axle run build"` and the like to the root `package.json`'s scripts as your packages get them. Each one runs the task in every package that has it, in dependency order, and Axle replays a task from its cache when nothing it reads has changed.
