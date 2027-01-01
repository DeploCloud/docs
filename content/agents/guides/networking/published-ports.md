### Tools

- MCP `set_app_ports`, GraphQL `setAppPorts(id, ports)`. Each entry is `published` (on the server), `target` (in the app) and `protocol` (`tcp` or `udp`, `tcp` when left out).
- It replaces the whole list. Read the current one with `get_app` first, and send it back with the new entry. An empty list closes every port.
- MCP `check_host_ports` asks a server which ports are in use. It needs `create_databases` (**Create databases**).
- The change starts at the next deploy: call `deploy_app` after it, when the person agrees.

### Who can

- `configure_apps` (**Configure apps**) in the team, plus **Publish ports**, a permission an instance admin gives to the person in **Settings -> Users**.
- On a hosting provider's instance that permission is replaced by a dedicated IP of the team. Without one: `Publishing ports needs a dedicated IP, and your apps use the server's shared one.`

### Limits

- `published` is 1024 to 65535, `target` is 1 to 65535, 20 per app.
- A server port has one owner. An app and a database, or a TCP and a UDP entry of two apps, cannot share the number.
- A port held by a program outside Deplo is found only at the deploy, which fails.
- On an IPv6 address the app must listen on IPv6 too.
- Pull request previews never publish ports.

### Compose apps

`set_app_ports` is refused: `A compose stack publishes its ports in its own compose file.` Add `ports:` with `update_app_compose`. The same permission is needed.

Publishing port 53 on every address can take over the server's own name resolution, and its apps stop reaching the internet by name. Bind it to one address: `203.0.113.10:53:53/udp`.

### Errors

| Message | Cause |
| --- | --- |
| `Port {port} is already published on this server. Pick a different one.` | Another app or database has it |
| `A published port must be between 1024 and 65535: {port}` | Too low. Use a higher one, or a domain for a website |
| `An app can publish at most 20 ports.` | |
| `You don't have permission to publish ports` | **Publish ports** is off for this person |

### Ask first

A published port has no HTTPS and no login in front, and it is open to everyone who reaches the server. Before publishing a database or an admin page, say so and suggest a domain, or a firewall rule that lets only some addresses in.
