The run itself, what stops and the takeover are in [Migrations](/migrations).

### The token

- One token reads one team. Several teams: one token each, queued in one session.
- Ask for `root`, created by an admin or owner. Deplo checks at **Connect** that the token can read values, read compose files and stop services, and refuses it otherwise.
- Coolify answers on port 8000 unless it is behind a proxy. Deplo adds `/api/v1` to the address by itself.

### What arrives

| On Coolify | In Deplo |
| --- | --- |
| `dockerfile` application | App built from its repository with that Dockerfile |
| `nixpacks`, `static` | Railpack |
| `dockerimage` | App running that image |
| `dockercompose`, one-click service | Compose app |
| PostgreSQL, MySQL, MariaDB, MongoDB, Redis, ClickHouse | The same engine, with its data |
| Persistent storage | Volume, with its data |
| File storage | File under **Storage**. Folders and files that are not text travel as data |
| Shared variables of a team, project or environment | Shared variables at the same level |
| Shared variables of a server | Offered to the project: Deplo has no server level |
| Scheduled tasks | Cron jobs, switched off for the app |

### Variables

- Secret stays secret. A value Coolify does not return arrives empty and the report names the key.
- A `$` reference Coolify expands at run time arrives as written, and the report names it.
- `COOLIFY_*` variables are dropped and the report does not say so. Search the code for `COOLIFY_` before the switch and add replacements.

### Not carried, named in the report

Custom labels, docker run options, pre- and post-deploy commands, network aliases, custom nginx configuration, a Dockerfile typed in the panel with no repository, a database's custom configuration file, KeyDB and Dragonfly, backups kept on Coolify's disk.

### Messages

| Message | Cause |
| --- | --- |
| `Coolify's API is turned off on that instance` | The API switch in Coolify's settings |
| `Coolify only accepts API calls from the IP addresses on its list` (1.0.1: `from an allowed IP`) | The IP list does not hold the Deplo server |
| `That token does not have the permissions this needs` (1.0.1: `does not carry`) | Not a `root` token |
| `This token cannot read values`, `cannot read compose files`, `cannot stop a service` | Same, or its owner is not an admin |
| `Coolify refused the token` | Expired, deleted or mistyped |
| `Coolify kept rate limiting Deplo` | More than 200 requests a minute. Wait and run again |
| `would not answer for the` ... `shared variables` | The reason is in the message. Copy those variables by hand |
