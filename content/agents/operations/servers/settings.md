### Operations

Instance admins only. The MCP tool `update_server` covers role, teams, build fallback, addresses, deploys at once and timezone.

| Setting | Mutation | Values |
| --- | --- | --- |
| Name | `renameServer` | 60 characters at most |
| Who can deploy | `setServerTeams` | All teams, or a list |
| Server type | `setServerRole` | `everything`, `build`, `storage` |
| Deploys at once | `setServerDeployConcurrency` | 1 to 50, 1 by default |
| Build for other servers | `setServerBuildFallback` | On by default only on Deplo's own machine |
| Free domains point at | `setServerAddressFamily`, `setServerPreferredAddress` | IPv4, IPv6, or a typed IP |
| Timezone | `setServerTimezone` | An IANA zone |

Actions: `checkServerHealth`, `restartServerWorkloads`, `restartServerTraefik`, `restartDeploPanel`, `runCleanupNow`, `reissueServerBootstrap`. MCP: `check_server_health`, `restart_server_workloads`, `restart_server_traefik`, `run_cleanup`, `get_server_host_info`.

### When a change is refused

- **Teams:** `servers.teamAccess.stillUsed` names the teams that still have an app, database, preview, build or backup destination there.
- **Type:** leaving Everything is refused while apps or databases live there, or previews run there. Going to Backups is refused also while apps build there.
- A server installed as Backups has no Docker: run its install command again before another type.
- From Build to Everything, apps run but their domains don't open until the install command is run again: a Build server has no proxy.

### Free addresses

- IPv4 `203.0.113.10` gives `name-cb00710a.deplo.site`. IPv6 `2001:db8::10` gives `name-v6-2001-db8--10.deplo.site`.
- A change renames the free address of every app on the server at once. The call returns how many moved. Each app answers on the new one only after its next deploy, and the old one stops with it: **ask first**, then redeploy them.
- Only an IP is accepted: no host name, no loopback. A private IP works inside its own network.

### Actions

- Restarting apps and databases goes one at a time. It skips the stopped ones and any in a deploy, a restore or a move.
- Restarting the routing closes every site on the server for a few seconds. **Ask first.**

### Other facts

- Backup schedules and cleanup run on UTC. Automatic updates follow the timezone of Deplo's own machine until one is picked.
- A disk over 90% shows a warning on the server and one line in Activity.
- Members see only the servers their team can use: `servers`, `server`, MCP `get_server`.
