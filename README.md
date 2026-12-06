# Stephen News workspace

Frontend monorepo with pnpm 10.13.1, Turborepo, Next.js, React, and TypeScript.
Use Node 22.15+ and below 25 for the local CodeGraph CLI.

## Development

```sh
pnpm install
pnpm run dev:stephen-daily
```

Stephen Daily: http://localhost:3000. Docs: http://localhost:3001 (`pnpm run dev:docs`).
`pnpm dev` starts both apps.

## Root commands

Run these commands from the workspace root. Scripts are defined in the root `package.json`;
they invoke Turborepo internally where needed.

| Command                                                            | Action                                                                |
| ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `pnpm run dev`                                                     | Start both apps in development                                        |
| `pnpm run dev:stephen-daily`                                       | Start Stephen Daily on port 3000                                      |
| `pnpm run dev:docs`                                                | Start Docs on port 3001                                               |
| `pnpm run build`                                                   | Build all apps                                                        |
| `pnpm run build:stephen-daily` / `pnpm run build:docs`             | Build one app and its dependencies                                    |
| `pnpm run start:stephen-daily` / `pnpm run start:docs`             | Serve a production build on port 3000 / 3001; build first             |
| `pnpm run lint` / `pnpm run lint:check`                            | Check ESLint across the workspace                                     |
| `pnpm run lint:fix`                                                | Apply available ESLint fixes across the workspace; bypass Turbo cache |
| `pnpm run lint:stephen-daily` / `pnpm run lint:docs`               | Check ESLint for one app and its shared dependencies                  |
| `pnpm run check-types`                                             | Check TypeScript across the workspace                                 |
| `pnpm run check-types:stephen-daily` / `pnpm run check-types:docs` | Check TypeScript for one app and its shared dependencies              |
| `pnpm run format`                                                  | Format files with Prettier                                            |
| `pnpm run format:check`                                            | Check formatting without changing files                               |
| `pnpm run check`                                                   | Run formatting check, ESLint, and TypeScript checks in sequence       |

Before submitting changes, run `pnpm run check`. To apply automatic fixes, use
`pnpm run lint:fix` and `pnpm run format`, then run the checks again.

To run Stephen Daily in production locally:

```sh
pnpm run build:stephen-daily
pnpm run start:stephen-daily
```

## Generate and preview posts

Run these commands from the workspace root.

Generate content once from MDX in `packages/stephen-contents/articles/`:

```sh
pnpm --filter stephen-contents build
```

Generated data is written to `packages/stephen-contents/.velite/`.

Start Stephen Daily with automatic content generation and MDX watching:

```sh
pnpm dev:stephen-daily
```

Watch content independently without starting the app:

```sh
pnpm --filter stephen-contents dev
```

Generate content and check its TypeScript types:

```sh
pnpm --filter stephen-contents check-types
```

See [Stephen Contents](packages/stephen-contents/README.md) for collections and frontmatter,
and [content pages](apps/stephen-daily/README.md#content-pages) for routes and rendering.

## Workspace architecture

| App                                                  | Purpose                                                                                      |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| [`apps/stephen-daily`](apps/stephen-daily/README.md) | Personal publication on port 3000. Its README covers app structure, UI, content, and design. |
| [`apps/docs`](apps/docs/README.md)                   | Next.js documentation app on port 3001.                                                      |

pnpm links the packages declared in `pnpm-workspace.yaml`. Turborepo runs package scripts according to the task dependencies in `turbo.json`.

### Shared packages

| Package                                                   | Purpose                                                                                                            |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `@repo/stephen-ui`                                        | shadcn primitives in `src/base`, Daily compositions in `src/daily-components`, shared CSS in `src/styles/base.css` |
| [`stephen-contents`](packages/stephen-contents/README.md) | MDX collections and Velite generation                                                                              |
| `@repo/stephen-utils`                                     | Framework-independent helpers, including `cn`                                                                      |
| `@repo/stephen-lib`                                       | Shared integrations and application libraries; currently an empty entry point until a concrete integration exists  |
| `@repo/stephen-eslint-config`                             | Shared base, React, and Next.js ESLint flat configs                                                                |
| `@repo/stephen-typescript-config`                         | Shared TypeScript configs                                                                                          |

Use `workspace:*` for internal dependencies. Source packages are consumed directly by Next.js, without a separate library build. See the [shared UI setup](packages/stephen-ui/README.md#styles-in-an-app) for stylesheet and package integration.
TypeScript is pinned to 6.0.3 to satisfy the installed typescript-eslint peer contract.

## Editor auto-imports

Open the workspace root in VS Code/Cursor. `.vscode/settings.json` prefers non-relative
auto-imports and points IntelliSense to the workspace TypeScript installation.
Select **TypeScript: Select TypeScript Version → Use Workspace Version**, then restart the TS server
if import suggestions are still cached.

Use `@/...` for files inside an app and public package exports such as
`@repo/stephen-ui/daily-components` for shared components. Avoid importing `packages/.../src` directly.

## Lint and formatting

Every app and package has a lint task using `@repo/stephen-eslint-config`.
Use `base` for TypeScript libraries, `react-internal` for React packages, and `next-js` for Next.js apps.
New packages must depend on the shared config and expose a lint task so Turbo includes them.

```js
export { config as default } from '@repo/stephen-eslint-config/base'
```

The base config enforces JavaScript/TypeScript recommended rules, type-aware checks for source files,
import validation/cycles, Turbo environment rules, and the root Prettier configuration.
React presets add React recommended/JSX runtime and accessibility rules; Next.js inherits these.
ESLint is pinned to 9.39.5 for compatibility with the React/accessibility plugins.
Errors are not downgraded to warnings. See `packages/stephen-eslint-config/README.md` for scope and exceptions.
`.prettierrc.json` is the shared source of truth: tabs, no semicolons, single quotes, 120 columns, LF.

```sh
pnpm format
pnpm format:check
pnpm lint
pnpm check-types
pnpm build
```

## Agents

`AGENTS.md` defines project rules. Project skills: `.agents/skills/codegraph` and `.agents/skills/caveman`.
Codex MCP configuration uses the local CodeGraph binary through pnpm. Restart Codex and trust this project to enable it.
Use `$caveman` for concise replies, `normal mode` to stop.

```sh
pnpm exec codegraph init --yes
pnpm exec codegraph sync
pnpm exec codegraph status
```

The `.codegraph/` index is local and ignored by Git.

References: [shadcn monorepo](https://ui.shadcn.com/docs/monorepo),
[Tailwind Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs),
[typescript-eslint](https://typescript-eslint.io/getting-started/).
"# stephen-daily"
"# stephen-daily"
"# stephen-daily"
"# stephen-daily"
"# stephen-daily"
