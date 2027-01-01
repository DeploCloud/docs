### Remove a server

Instance admins only. **Ask first**, and name the apps that will move.

1. `serverRemovalBlockers(id)` lists the apps, databases and backup destinations on it, from every team, with the servers each can move to.
2. `moveOffServer` for apps and databases. They redeploy on the new server and their data is copied: wait for it. Removing the server earlier leaves that data behind.
3. `removeDestinationOffServer` for destinations.
4. `removeServer`, or the MCP tool `remove_server`.
5. `agentUninstallCommand` gives the command for the machine. It needs root there.

- The old server must be online to copy the data. With a dead one, a database does not move, and an app with data is kept stopped on the new server until the old one answers or somebody accepts to start it empty. Replace the machine instead: see [A server is gone for good](/troubleshooting/servers-and-agents#a-server-is-gone-for-good).
- A destination with no schedule and no backup goes away with the server.
- Backup files on the disk can be deleted only while the server answers.
- Not in that list, but it refuses the removal: apps that build there (`servers.role.builds`) or run their previews there (`servers.role.previews`).
- The machine Deplo runs on is refused: `servers.removal.deploHost`.
- Removing does not touch the machine. Its agent can no longer connect.
- `uninstallServerAgent` is only for a migration source.

### uninstall.sh

The panel serves it at `/uninstall.sh`. It runs as root.

| Flag | Effect |
| --- | --- |
| none | Prints what it would do and changes nothing |
| `--yes` | Does it |
| `--agent-only` | Leaves the panel, removes the agent, the proxy and the containers Deplo deployed there. For a server taken out of Deplo |
| `--purge-data` | Also deletes volumes, images, the stacks folder and `/opt/deplo` with its `.env` |
| `--purge-backups` | Also deletes the backup files on this machine |

- With `--yes` alone, every container Deplo deployed on that machine is removed. Volumes, images, `/opt/deplo` and the backup files stay.
- Containers Deplo did not create are never touched.
- `/opt/deplo/.env` holds `DEPLO_SECRET`. Without it, and without a destination's recovery key, encrypted backups can't be opened.
- `--agent-only` on Deplo's own machine stops the proxy, so the panel stops answering. Run the installer again to bring it back.
- **Never run `--purge-data` or `--purge-backups` without an explicit yes from a person.** Neither can be undone.
