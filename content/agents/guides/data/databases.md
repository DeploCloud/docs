### Permissions
| Action | Permission |
| --- | --- |
| Create | **Create databases** (`create_databases`) |
| Settings, version, resources, move to another server | **Configure databases** (`configure_databases`) |
| Start, stop, restart, redeploy | **Start & stop databases** (`control_databases`) |
| Rebuild, delete | **Delete databases** (`delete_databases`) |
| Console, cron jobs | **Open a database console** (`open_database_console`) |
| See the connection string | **Reveal secret values** (`reveal_secrets`) |
| Expose publicly | **Publish ports** |

### Engines
First version is the default; any published tag can be typed.

| Engine | Versions offered | Variable |
| --- | --- | --- |
| PostgreSQL | 18, 17, 16 | `DATABASE_URL` |
| MySQL | 8.4, 8.0 | `DATABASE_URL` |
| MariaDB | 11, 10 | `DATABASE_URL` |
| MongoDB | 8, 7 | `MONGODB_URI` |
| Redis | 8, 7 | `REDIS_URL` |

ClickHouse is an app in the App Store, not a managed database. Username and database name are fixed at creation; the password can be rotated. Redis has only a password.

### Who can reach it
- By its internal name: only an app in the same environment (or both in none) on the same server. Anything else needs **Expose publicly**, a host port between 1024 and 65535.
- Exposed traffic is not encrypted: the password is the only protection.
- A build never has the private network: it needs the public address.
- The connected variable is refreshed on every deploy and is for production only. A pull request preview does not get it: set a preview override.
- A connected app that cannot reach it stops at deploy: `{key} comes from {db}. {db} runs on another server than {app} and is not publicly reachable.`

### Versions
- Changing the version applies on the next **Redeploy**.
- PostgreSQL: a new major version is refused. Every engine: a downgrade is refused. MongoDB goes up one major at a time. MySQL 5 goes to 8.0 first, MySQL before 8.4 goes to 8.4 before 9.
- `... version {to} cannot open it` means create a new database and restore a backup into it. `... cannot upgrade it in one step. Change it to version {via} and redeploy it first.` names the step.

### Actions and data
- Start, stop, restart and redeploy keep the data. **Rebuild** erases it, keeps the credentials and the backups. **Delete** erases the data and every stored backup.
- `{db} was NOT deleted: {server} could not be reached`: nothing was removed. **Delete it from Deplo anyway** shows after that failure, for a server that is gone for good.
- `Could not delete every backup (failed for 1 destination)`: bring the destination back and delete again.
- After a rotation the old password stops working at once; connected apps need a redeploy.

### Messages
| Message | What to do |
| --- | --- |
| `The database is still being created` | Wait for it. A failed creation ends in Error with the alert `Database {name} could not be set up`: fix the cause, then **Redeploy** |
| `{path} is inside this engine's data directory` | Put the config file somewhere else |
| A database cannot change environment | One connected app: move both. Several: disconnect them first |

### Details
- The **Console** tab shows after it is opened once from **Settings -> Advanced**. It is a terminal in the container: run `psql`, `mysql`, `mongosh` or `redis-cli` there.
- Config files are up to 1 MiB each; saving them restarts the database. A custom command on Redis must keep `--requirepass`, or the database has no password and its backups fail.

### API and MCP
- GraphQL: `createDatabase`, `createDatabaseForApp`, `updateDatabase`, `updateDatabaseImage`, `setDatabaseMounts`, `setDatabaseRunning`, `restartDatabase`, `redeployDatabase`, `rotateDatabasePassword`, `wipeDatabase` (Rebuild), `deleteDatabase`, `connectDatabase`, `disconnectDatabase`, `moveDatabaseToEnvironment`.
- MCP: `list_databases`, `get_database`, `create_database`, `update_database`, `control_database`, `redeploy_database`, `connect_database`, `disconnect_database`, `set_database_config_files`, `wipe_database`, `delete_database`.

### Ask before
Rebuild, delete, **Expose publicly** and a password rotation. Take a backup before the first two and before a version change.
