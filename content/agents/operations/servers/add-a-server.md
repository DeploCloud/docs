### How Deplo and a server connect

- Deplo is the panel. Apps, their data and their backups live on the servers.
- Each server runs `deplo-agent`. It connects out to the panel's own address over HTTPS, so Deplo needs no open port and no SSH on it. Apps need `80` and `443` open: the server answers for them and gets their certificates.
- The machine Deplo runs on is a server too, and the only one that can't be removed.
- Servers belong to the instance. Which teams may deploy there is a setting of the server.
- An app and its database reach each other by name only on the same server and in the same Environment.
- The panel being down does not stop the apps.

### Adding one

- Instance admins only. `addServer` or the MCP tool `add_server` gives the command: somebody with root must run it on the machine. An agent can't do that step from Deplo.
- The command is shown once. It works once, for an hour. A new one: `reissueServerBootstrap`, or **Show install command**, which reads **Reinstall server agent** after the first connection.
- Panel on `http://`: the call is refused (`servers.enroll.unencrypted`) until `acceptUnencrypted` is set. Ask first: the command and its token travel in the clear.
- Defaults: every team, one deploy at a time. Name: 60 characters at most.
- Options at the end of the command: `--check` only checks the machine, `--force` installs although a check failed. Use `--force` also on a virtual machine copied from another server.

### Types

| Panel | API | Notes |
| --- | --- | --- |
| Everything | `everything` | Needs 80 and 443 |
| Build | `build` | No proxy |
| Backups | `storage` | No Docker |
| Migration source | `import` | Added only by the migration wizard, hidden from the list, can't be changed |

### Behind a router

Forward `80` and `443` to the machine. Deplo uses the router's public address for its apps when the machine has none. Wrong address: type it in **Free domains point at**, **Manual**.

### Readiness

`checkServerReadiness`, or `check_server_readiness`. Groups: Agent, Docker, Routing, Host capacity, Build methods, Deplo configuration. Nothing is stored. `skipped` means the check could not run: it is not a pass.

### States

| State | Meaning |
| --- | --- |
| Provisioning | The command has not been run, or the agent never connected |
| Online | Connected, ready |
| Offline | Not connected |
| Degraded | Connected, but Docker does not answer |
| Error | Its certificate is not trusted or expired, or its agent is too old or failed |
| Unknown | The last reading is old. Call `checkServerHealth` |
