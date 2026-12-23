# {{name}}

A monorepo with [Axle](https://axlers.dev) set up, made with `axle create` from the React + Express template.

## Inside

- `apps/web`: a React app on Vite, in TypeScript, from `create-vite`
- `apps/api`: an Express API, from `express-generator`

## One address

While `{{run}} dev` runs, Axle's dev proxy serves both apps on http://localhost:8080: `/api` goes to the API on port 3000 and everything else to Vite on port 5173. The web app calls `fetch('/api/hello')` with no cross-origin settings, as it would in production. The routes are under `[proxy]` in `axle.toml`.

## Shared settings

The config packages in `packages/` hold the settings every project shares: `@repo/typescript-config`, and the ones for the linter and formatter you chose. Each project depends on them and has its own small config file that extends them, so a project adds its framework's rules there or overrides a shared one. Its `lint` and `format` scripts run them.

Libraries the apps share go in `packages/` too. `{{axle}} generate package <name>` creates one that extends the same settings. `{{axle}} generate` lists every other generator, with those of the plugins in `axle.toml`, and the [editor extensions](https://axlers.dev/docs/getting-started/editor-integration/) show them all in a form.

## Commands

```sh
{{run}} dev
{{run}} build
{{run}} test
{{run}} typecheck
{{run}} lint
```

Each one runs the task in every package that has it, in dependency order. Axle replays a task from its cache when nothing it reads has changed. See the packages with `{{axle}} graph`, and what a command would run with `{{axle}} run build --dry`.
