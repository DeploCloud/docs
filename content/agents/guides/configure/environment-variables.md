### Permissions
- **Manage environment variables** (`manage_env`) to see and change the tab. A shared variable needs it on the whole team. Reading a connected database's live value needs **Reveal secret values** (`reveal_secrets`); **Redeploy** needs **Deploy apps** (`deploy_apps`).

### Names, types and limits
- A name matches `^[A-Za-z_][A-Za-z0-9_]*$`. A note is up to 1000 characters and is never deployed.
- Types are plain and secret. Plain to secret is one way. A secret of one app cannot be edited; a shared secret can be overwritten from **Variables -> Shared**.
- Pasted `.env` rows are always plain. A name written twice keeps the last value. A name that already exists as plain is replaced, after a confirmation.
- `addEnv` skips a name that already exists as a secret and reports it in `skippedSecrets`.
- A change reaches the container on the next deploy, never on a restart.

### Precedence
1. Preview override, in a pull request preview only.
2. Shared variable the app has added.
3. The app's own variable.

On a Compose app, a name the compose file sets in `environment:` keeps the compose value over all three. A preview built from a fork inherits no variable of the app, plain or secret: it gets only the plain preview overrides.

### Shared variable scopes
Team, projects (optionally narrowed to some environments) and apps, in any combination. Only the apps scope links the variable at once; the others only offer it, and each app must add it.

### Builds
- A `Dockerfile` build gets only the names it declares with `ARG`. Every other build method gets all of them.
- Never passed to a build: `PATH`, `HOME`, `TMPDIR` and names that start with `LD_`, `DOCKER_`, `BUILDKIT_`, `BUILDX_`, `COMPOSE_` or `XDG_`.
- Values a framework inlines at build time (`NEXT_PUBLIC_*`, `VITE_*`) need a new build, not a restart.

### Names Deplo adds or reads
- Read from the repository: `.env.example`, `.env.sample`, `.env.template`. A listed name asks for a value until it has one or is dismissed.
- Added in previews: `DEPLO_ENVIRONMENT`, `DEPLO_PREVIEW`, `DEPLO_PREVIEW_HOST`, `DEPLO_PREVIEW_URL`, `DEPLO_GIT_BRANCH`, `DEPLO_PR_NUMBER`.
- A value identical to the connection string of a database in the team that the app can reach is connected to that database on save, and then follows its password and address.

### API and MCP
- GraphQL: `addEnv`, `upsertEnv`, `renameEnv`, `setEnvNote`, `makeEnvSecret`, `deleteEnv`, `unlinkEnv`, `dismissEnvExampleKey`, `saveSharedVar`, `setSharedVarNote`, `makeSharedVarSecret`, `deleteSharedVar`, `setSharedVarAppLink`.
- MCP: `list_env`, `set_env`, `set_env_var`, `import_env`, `set_env_note`, `delete_env_var`, `list_preview_env`, `set_preview_env_var`, `list_shared_vars`, `save_shared_var`, `set_shared_var_note`, `delete_shared_var`, `list_app_shared_vars`, `link_shared_var`.

### Errors
| Message | Cause |
| --- | --- |
| `Invalid variable name` | The name breaks the rule above |
| `A variable named {key} already exists on this app` | Rename onto a taken name |
| `{key} is a secret and cannot be edited. Delete it and add it again.` | Changing an app's secret |
| `Share with at least one app, project, or the team` | No scope picked |
| `{key} is already shared with the same apps and projects` | A second shared variable with the same name and scope |

### Ask before
Deleting a secret (its value cannot be recovered) and deleting a shared variable (every app loses it on its next deploy).
