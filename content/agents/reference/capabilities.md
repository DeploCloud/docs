### How refusals look

`/api/graphql` answers **HTTP 200 even when it refuses**. Read `errors[].extensions.code`, never the status:

| Code | Meaning |
| --- | --- |
| `UNAUTHENTICATED` | No token, or it is wrong, revoked or expired |
| `FORBIDDEN` | The permission is missing. The message names it |
| `TWO_FACTOR_REQUIRED` | The team or the role requires a second factor and the account has none |
| `NOT_FOUND` | It does not exist, or the caller cannot see it |
| `BAD_INPUT`, `CONFLICT` | The value is refused, or something already has it |
| `RATE_LIMITED` | Wait, then try again |
| `SERVER_UNREACHABLE`, `SERVER_OUTDATED` | The server is offline, or its agent needs an update |
| `GITHUB_LIMITED`, `UNAVAILABLE`, `INTERNAL` | GitHub's limit, a service that is down, an error of Deplo |

HTTP 403 comes only when the `X-Deplo-Team` header (id or slug) names a team the token cannot act in. `/api/mcp` is different: it does answer 401 for a bad token and 403 for a team that is closed to it. More in [Conventions](/api-reference/conventions).

A refusal is an answer. Tell the user which permission is missing and who can give it, and do not look for another way to the same result.

### What a caller really has

- A token or an AI agent can do what its own list says, cut down to what its owner holds in that team at that moment. Read it with `whoami`, or `apiContext { capabilities }`.
- Ids are the same in roles, folder shares, API tokens and MCP.
- A grant on an app, environment, folder or project replaces the role there: see [Roles and folder access](/guides/team/roles).

### Permissions that do more than their label

| Id | Also |
| --- | --- |
| `delete_apps` | Deletes a single past deployment |
| `deploy_apps` | Updates an app from the App Store |
| `configure_apps` | Deploy hook, files and published ports of an app |
| `restore_backups` | Downloads a backup (an app's one also needs `reveal_secrets`), and undoes the last App Store update |
| `manage_backup_destinations` | With `delete_backups`, removes a destination together with its files |
| `manage_crons` | On a database, needs `open_database_console` too |
| `move_apps` | To another team, needs `manage_env` here and `move_apps` there. Also needed to move or delete a folder that has apps |
| `configure_databases` | Moves a database to another server |
| `create_projects` | Starts an import |
| `manage_team` | Sees every folder, private ones included |
| `manage_monitoring` | Does nothing without an instance admin |

### Server access

- Set with `updateUserAdmin` by an instance admin. Nobody changes their own admin status.
- Not usable by a token narrowed to projects, folders or apps, nor by an extension.
- Losing `canMountHostVolumes` or `canConfigureTraefik` blocks the next deploy of an app saved with it, a Git push included: `...whoever saved it no longer has permission to let an app do that`. Give it back, or let somebody who has it save the app again. Losing `canExposePorts` blocks only the next save.
- On a Deplo that sells hosting, a port depends on the team's own IP address, not on `canExposePorts`.

### What to use instead of server access

| Wanted | Do this |
| --- | --- |
| A server folder for uploads | A **Volume** in [storage](/guides/configure/storage) |
| A server folder for a config file | A **File** in storage |
| A port so that another app can connect | Nothing: apps in one environment on one server reach each other by name. `expose:` is allowed |
| `network_mode: host` for a website | A [domain](/guides/networking/domains-and-https) |
| A port for a game or mail server | Ask an instance admin for **Publish ports** |
