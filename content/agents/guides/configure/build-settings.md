### Change them without the panel

- GraphQL `updateAppBuild`, MCP `update_app_settings`. Both need `configure_apps` (**Configure apps**). Apply with `redeploy` or `deploy_app`.
- Fields: `buildMethod`, `rootDir`, `installCommand`, `buildCommand`, `startCommand`, `outputDir`, `runtimeVersion`, `port`, `buildCache`, `skipUnchangedDeployments`, and `settings` with `dockerfilePath`, `dockerContextPath`, `dockerBuildStage`, `composeFile`, `staticSinglePageApp`.
- MCP takes the same fields, without `settings` and `skipUnchangedDeployments`.
- A value you set wins over detection. An empty one returns to detection, which runs again on every deploy.
- A Docker image app and a pasted Compose app have no build settings.

### Build methods

| Panel | `buildMethod` | What it does |
| --- | --- | --- |
| **Automatic** | `auto` | In the root directory: a file named exactly `Dockerfile`, else a Compose file that builds something, else Railpack |
| **Dockerfile** | `dockerfile` | That file. **Build stage** picks one stage of a multi-stage file |
| **Compose** | `compose` | The Compose file of the repository, whatever is in it |
| **Always build with Railpack**, in **Advanced** | `railpack` | Ignores the `Dockerfile` and the Compose file |

**Built with**, on a deployment's page, says what was used.

### Ports

| Framework | Port it starts from |
| --- | --- |
| Vite, Preact, Svelte | 4173 |
| Astro | 4321 |
| Angular | 4200 |
| Gatsby | 9000 |
| Eleventy, Vue | 8080 |
| AdonisJS | 3333 |
| Strapi | 1337 |
| Every other one, SvelteKit, Next.js and Nuxt included | 3000 |

If the app listens on another port, the deploy finds it, sends the traffic there and saves it. The app gets the number in `PORT`.

### Variables the build reads

- `RAILPACK_*`, set as variables of the app. `RAILPACK_PYTHON_VERSION=3.13` and the like pick the version of a language other than Node.js, `RAILPACK_PHP_EXTENSIONS` adds PHP extensions. A `railpack.json` in the repository is read too.
- In a `Dockerfile`, a variable reaches the build only through an `ARG` line with its name.

### Build cache

- On by default, for each app. **Clear cache** (`clearAppBuildCache`, `clear_app_build_cache`) makes only the next deploy build from zero. It deletes no data.
- **Build on** picks another server for the build. See [Build servers](/operations/servers/build-servers).

### Error strings

| String | Fix |
| --- | --- |
| `Node.js 25 is not available` | A released `runtimeVersion` |
| `is not available: set RAILPACK_PYTHON_VERSION to a released version` | That variable |
| `GitHub refused a download with its rate limit` | Deploy again in an hour, or connect the GitHub App and retry in a few minutes |
| `A native module failed to compile under Node 24` | `runtimeVersion` 22 |
| `Prisma's client was not generated before the build` | Put `npx prisma generate && ` before the build command |
| `A package needs PHP's gd extension` | `RAILPACK_PHP_EXTENSIONS=gd` |

### Screenshots

Taken after each production deploy. The newest 20 of an app and the live one are kept. Turning them off deletes the saved ones.
