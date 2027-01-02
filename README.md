<p align="center">
    <img src=".github/wordmark.svg" width="300" height="96" alt="Axle">
</p>

<h2 align="center">Axle templates</h2>

<p align="center">The templates that <code>axle create</code> starts a new monorepo from.</p>

<p align="center">
    <a href="#license"><img src="https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue" alt="License"></a>
</p>

Each template is a workspace with apps and the lint, format and TypeScript settings they share, cached by Axle from the first build. [`axle create`](https://axlers.dev/docs/reference/create/), behind `pnpm create axle`, asks which one you want:

```sh
pnpm create axle
```

| Template        | Kind       | What's inside                                                                                        |
| --------------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| `next-express`  | Full-stack | A Next.js app in `apps/web` and an Express API in `apps/api`                                         |
| `react-express` | Full-stack | A React app on Vite in `apps/web` and an Express API in `apps/api`, served together by the dev proxy |
| `next`          | Frontend   | A Next.js app with Tailwind CSS                                                                      |
| `react`         | Frontend   | A React app on Vite, in TypeScript, with Vitest                                                      |
| `vue`           | Frontend   | A Vue app on Vite with Vue Router, Pinia and Vitest                                                  |
| `nuxt`          | Frontend   | A Nuxt app                                                                                           |
| `angular`       | Frontend   | An Angular app with Vitest                                                                           |
| `sveltekit`     | Frontend   | A SvelteKit app in TypeScript                                                                        |
| `astro`         | Frontend   | An Astro site                                                                                        |
| `react-router`  | Frontend   | A React Router app with server rendering and Tailwind CSS                                            |
| `express`       | Backend    | An Express API                                                                                       |
| `nestjs`        | Backend    | A NestJS API with Vitest                                                                             |
| `expo`          | Mobile     | A React Native app with Expo Router                                                                  |
| `library`       | Library    | A TypeScript package built with tsdown and tested with Vitest                                        |
| `empty`         | Empty      | Just the workspace, ready for your own packages                                                      |

## Running it locally

The templates are tried with the Axle in a checkout beside this one, so they always match its newest code. You need Node.js 26 or newer, pnpm and Rust; on Windows, Rust also needs the Visual Studio C++ Build Tools. Clone both, and build Axle and its plugins and serve them from a local npm registry:

```sh
git clone https://github.com/axle-rs/axle
git clone https://github.com/axle-rs/axle-templates
cd axle
pnpm bootstrap
pnpm registry
```

Leave it running. In another terminal, in the folder that holds both, make `axle create` read the templates from your folder and install from that registry. In PowerShell:

```powershell
$env:npm_config_registry = $env:pnpm_config_registry = 'http://localhost:4873'
$env:AXLE_TEMPLATES = "$PWD\axle-templates"
axle\target\release\axle.exe create try-it --template next --pm pnpm
```

In a Linux, macOS or Git Bash shell:

```sh
export npm_config_registry=http://localhost:4873 pnpm_config_registry=http://localhost:4873
export AXLE_TEMPLATES="$PWD/axle-templates"
axle/target/release/axle create try-it --template next --pm pnpm
```

Then start the new monorepo:

```sh
cd try-it
pnpm dev
```

`pnpm clean` in this repository deletes what running a template inside it left behind, such as `node_modules` and caches.

## How a template is made

Each app is what its framework's own tool creates with its default answers: `create-next-app`, `create-vite`, `create-vue`, `create-nuxt`, the Angular CLI, `sv create`, `create-astro`, `create-react-router`, `express-generator`, the Nest CLI, `create-expo-app` and `create-tsdown`. They're left as those tools wrote them, with these exceptions:

- The agent instructions some of the tools add are left out. The Next.js apps keep their `AGENTS.md`, because `next dev` writes it again on every start.

- The Express API is created with `--no-view`, so it has no view engine, and its index route answers with JSON instead of rendering a view. Its dependencies are raised to their current versions, since `express-generator` still writes Express 4.16, and it gets a `dev` script that restarts it when a file changes.
- The Angular app gets a `dev` script that runs `ng serve`, and the NestJS API one that runs the same command as its `start:dev`.
- The Vue app doesn't recommend the ESLint and Oxc editor extensions, since you choose the linter.
- The test scripts of the Vue, Angular and library apps run the tests once instead of watching, so Axle can cache them.
- The Expo app leaves out the `reset-project` script, which only empties the starter.
- The Astro app's config is `astro.config.ts`, so its types are checked like the rest.
- The comments the tools write into code are left out.
- The library is named `lib`, without the placeholder author and links `create-tsdown` writes, nor its release scripts.
- The Express API prints `Listening on` with `console.log` instead of the `debug` package, and its `axle.toml` waits for that line, so `axle run dev` knows when it's ready.
- The React apps on Vite get Vitest and a first test, which `create-vite` leaves out.
- In `react-express`, the React app shows a message it fetches from the API, and the template's `axle.toml` serves both apps from one address with the dev proxy.
- The NestJS API leaves out `@nestjs/observe`, `@nestjs/mau` and the `deploy` script, which belong to hosted services that need an account.
- Scripts share names across templates: `dev` serves an app, `typecheck` checks types and `test` runs the tests, so `axle run typecheck` covers every app that has it.
- Every version is pinned exactly, at the latest one that works with the others, so a new monorepo starts from what was tested here. TypeScript is held at 6.0, the newest version typescript-eslint supports, and the Expo app keeps the versions its SDK asks for. Dependabot raises the others in weekly pull requests, once a version is a week old, since some package managers refuse newer ones; those held packages are raised by hand.

Around the apps, each template adds only the workspace:

- `package.json`, whose scripts run each task through Axle
- `pnpm-workspace.yaml`, which `axle create` turns into the `workspaces` field for npm, Yarn, Bun, nub and aube
- config packages in `packages/` with the TypeScript and lint settings the projects extend, and each app's small config files that extend them; `axle create` keeps the ones for the linter and formatter you choose
- `.gitignore` and a `README.md`; in it and in the README of each app and package, `axle create` fills in `{{name}}`, `{{manager}}`, `{{run}}` and `{{axle}}`: the name, the package manager and the commands it runs scripts and Axle with

`axle create` writes `axle.toml` itself, with the plugins `templates.json` lists.

`templates.json` lists the templates, with the official Axle plugins each one gets. `axle create` asks for the kind first, in a fixed order that starts with Empty, and then offers the templates of that kind in the order `templates.json` has them. The [templates page](https://axlers.dev/docs/getting-started/templates/) describes them for people using them.

## Adding a template

1. Create the app with its framework's tool, under `apps/` or `packages/` in a new folder named after the template, without installing anything.
2. Add the workspace files and the config packages, following another template, and point the app's config files at the config packages.
3. List it in `templates.json`, in the table above and under the npm `directories` in `.github/dependabot.yml`.
4. Try it with each package manager, as in [Running it locally](#running-it-locally).

The **Test** workflow builds the newest Axle and its plugins and serves them as above. With them it creates every template with every package manager, and with pnpm for the other linters and formatters, then runs its tasks twice, checking every task of the second run comes from the cache.

## Contributing

[Axle's contributing guide](https://github.com/axle-rs/axle/blob/main/CONTRIBUTING.md) applies here too. Please report security problems privately, as described in [SECURITY.md](SECURITY.md).

## License

The templates are licensed under either of the [Apache License, Version 2.0](LICENSE-APACHE) or the [MIT License](LICENSE-MIT), at your option.
