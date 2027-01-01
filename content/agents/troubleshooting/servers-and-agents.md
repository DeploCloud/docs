### Where to look

1. `servers` or MCP `list_servers`, `get_server`: state, agent version, agent update.
2. `check_server_health` for a fresh state, `check_server_readiness` for what to fix.
3. `journalctl -u deplo-agent -f` on the machine, as root. No such unit means the install command never ran.

### States and causes

| State | Cause |
| --- | --- |
| Offline | The agent has no connection to the panel: machine off, no internet, or its outgoing HTTPS is blocked |
| Degraded | The agent answers, Docker does not |
| Error | Certificate not trusted or expired, agent of another generation, or an error of the agent |
| Unknown | Old reading |
| Unusable | The agent is too old, updating, or never connected. Every action is refused. Apps keep running |

`hasn't connected to Deplo yet`, in the banner for admins and on the server: the install command gave the machine its identity, but its agent never opened its connection to the panel's address. It comes back by itself once it does. **Retry now** is refused until then. It is not **Provisioning**, where the command never finished.

Messages: `This server can't reach Deplo at ...`, `This server is being updated.`, `This server can't be used until its server agent is reinstalled.` For the last, the button is in the server's menu, though the text names an Advanced tab.

### Agent updates

- `Update failed, retrying in N min`: retried for 24 hours, then `(gave up after 24 h)`. `retryServerAgentUpdate` tries at once.
- `Update stopped: the new server agent did not stay up`: the other servers wait for this one.

### Install command

| Message | Cause |
| --- | --- |
| `bootstrap token has expired`, `has already been used` | One hour, one use. Ask for a new command |
| `This machine is already connected to Deplo as a server.` | Reinstall from that server's menu. `--force` only for a copied virtual machine |
| `Ports 80/443 are already in use on this host, NOT installing Traefik.` | The agent installs, but apps there get no traffic until the ports are free and the command is run again |
| `Docker is running N container(s), so it was NOT restarted.` | New address pools for Docker wait for a restart: `systemctl restart docker` when the apps can stop for a moment. Ask first |
| A warning on the agent step of `install.sh` | The panel is up. Run the installer again |

Disk: 8 GB free on `/` for an install, 4 GB for an update, 30 GB recommended.

### Limits Deplo reports

- CPU, memory or disk from 90%: shown in Monitoring. Disk over 90% also on the server and in Activity, with the biggest app.
- Docker networks: each Environment uses one on each server. Docker allows about 31 by default. Cleanup helps only when deleted apps left some behind. Otherwise set `default-address-pools` in `/etc/docker/daemon.json` and restart Docker.

### A lost server

- Replace the machine and keep the server: `reissueServerBootstrap`, then the command on the new machine. Apps, settings, schedules and restore points stay. Free addresses follow the new IP by themselves. An app's own domains need their DNS changed.
- Volumes start empty on the new machine: redeploy, then restore a backup kept in S3 or on another server.
- Moving off a dead server does not copy data: a database's move fails, and an app with data stays stopped until somebody accepts to start it empty.
- `removeServer` works without the machine, once nothing is left on it in Deplo.
- **Ask before deleting an app or a database to empty a dead server:** its backups are deleted with it.
