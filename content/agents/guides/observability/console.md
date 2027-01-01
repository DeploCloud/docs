### Permissions and switches

| Target | Permission | Switch |
| --- | --- | --- |
| App | **Open an app's console** (`open_app_console`) | Off by default. Turning it on needs **Configure apps** (`configure_apps`) |
| Database | **Open a database console** (`open_database_console`) | None |

Turn it on through the API with `update_app_settings` (`consoleEnabled: true`) or `updateAppSettings`. In the panel the switch is a draft until **Save**, and then a dialog asks to confirm. Turning it off closes the open sessions. Both are written in [Activity](/guides/team/activity).

### Running a command

- No MCP tool runs a command. GraphQL has `consoleInfo`, `execConsole`, `databaseConsoleInfo` and `execDatabaseConsole`.
- Each line is one separate `exec`, with no terminal attached: 30 seconds at most, and the last 1 MiB of each output stream.
- Nothing carries over between lines: no current folder, no exported variable, no background job. Chain with `&&`.
- It runs as the container's user, so `apt install` or writing to a root folder can fail with `Permission denied`.
- Full-screen and interactive programs do not work. Use their one-shot form: `psql -U <user> -d <db> -c "..."`, `redis-cli INFO`, `mysql -e "..."`.

### Shell menu

`auto` uses the container's own shell (`sh`, then `bash`, `ash`, `busybox`), so pipes and redirects work. Only an image with no shell runs the command raw: the first word is the program and the rest are plain arguments, with no pipes. The panel's tooltip that says `auto` always runs raw is wrong.

### Shell and Attach

- **Shell** runs commands. **Attach** shows the live output of the app's main process.
- Attach accepts typing only when the container was started with its input open, which is rare: `The main process doesn't read input`. Leaving Attach never stops the app.

### Several containers

A Compose app or an app with replicas shows a picker, one row per container. Nothing asks which one to use, so check the picked row before running something that writes.

### Answers and their cause

| Answer | Cause |
| --- | --- |
| `the console is turned off for this app` | The switch is off |
| App is not running | No running container. Deploy or start it |
| `Server unreachable: ...` | The server does not answer Deplo |
| `[exit N]` | The command ended with that code |
| `no container on the host - redeploy the database` | The database's container is gone. Its data is in its volume |

### Before you run something

- Files written in the container are lost at the next deploy, except inside a [storage](/guides/configure/storage) path.
- Ask the user before anything that writes to a database or deletes files. Make a [backup](/guides/data/backups-and-restore) first.
