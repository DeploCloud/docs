### Move an app to another server
- Needs **Configure apps** (`configure_apps`). The **Server** card shows only with two servers or more that run apps, and when the plan lets the team choose its server.
- An app keeps data on its server when it has a Volume, a Bind, a volume or a `./` folder of its compose file, or a published port. Then Deplo stops it, copies the data and deploys it on the new server. If that fails, it goes back to the old one.
- An app with no data is not offline: the old server answers until the new one runs. The dialog still says it is offline during the copy.
- Not copied: a Bind and an `external` compose volume. The deploy log says `The ... is not copied by a move - it stays on {old}. Recreate it on {new} if the app needs it.`
- If the old server cannot be reached, the app stays stopped on the new one with status Error. Redeploy when the old server is back to copy the data, or **Deploy anyway** to start on empty storage.
- A generated address that holds the server's IP changes to the new IP. A custom domain keeps its name, so its DNS record must change.
- Apps and databases reach each other by name only on one server and in one environment. The dialog lists the ones it stops reaching.

### Move a database to another server
- Needs **Configure databases** (`configure_databases`). Stop, copy, start; the old data is removed only after the copy landed. If the copy fails, the database stays where it was and starts again.
- A stopped database moves and stays stopped. A published port must be free on the new server.
- Every connected app is marked as changed: redeploy it to get the new address. An app on another server can use it only with **Expose publicly** on.
- Activity `Moved {db}'s data to {server}, but its stack did not start there`: **Redeploy** the database.

### Transfer to another team
| | App | Database |
| --- | --- | --- |
| Permission | **Move & reorder apps** (`move_apps`) in both teams, **Manage environment variables** (`manage_env`) in the current one | **Move databases** (`move_databases`) in both teams |
| Kept | Data, address, variables, deployments | Data, connection string |
| Removed | Backup schedules, cron jobs, the old team's shared variables from the next deploy | Backup schedules, cron jobs |

- It restarts once and lands at the top level of the new team. Backups already taken stay in the old team.
- The target team must be allowed on the app's server: `{team} can't use the server this app runs on`. An instance admin grants that under **Settings -> Servers**.
- The app's databases go along unless turned off in the dialog. One that another app also uses is off by default. Their names must be typed too.
- `{team} already has a database named "{name}". Rename one of them first.`
- A repository connected through the old team is disconnected and auto-deploy stops: connect it again from the new team.
- A generated address changes when the old team had its own dedicated IP.

### API and MCP
- GraphQL: `moveAppToServer(id, serverId)`, `updateDatabase(id, input)` with `serverId`, `appTransferInfo`, `transferAppToTeam(id, teamId, databaseIds, deleteEmptyTeam)`, `databaseTransferInfo`, `transferDatabaseToTeam(id, teamId)`.
- MCP: `move_app_to_server`, `update_database`, `transfer_app`, `transfer_database`.

### Ask before
Any move of something that serves visitors (it can be offline while data is copied), **Deploy anyway** (the data is gone), and any transfer (only the new team can give it back).
