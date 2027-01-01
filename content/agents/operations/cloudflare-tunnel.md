### Access

- Instance admin, and GraphQL only: there is no MCP tool.

| Do | GraphQL |
| --- | --- |
| Read its state | `panelTunnel` |
| Turn on, or change the address | `setPanelTunnel(hostname, apiToken)` |
| Change only the token | `replacePanelTunnelToken(apiToken)` |
| Turn off | `disablePanelTunnel(url)` |

- This page is about the panel's own address. For an app, use a domain with `tunnel: true`: see [Automatic DNS](/guides/networking/automatic-dns).

### Token permissions

| Type | Item | Permission |
| --- | --- | --- |
| Account | Cloudflare Tunnel | Edit |
| Zone | DNS | Edit |
| Zone | Zone | Read |

### Turning it on

- Deplo creates the tunnel and a proxied CNAME record, waits up to 60 seconds for the connection, then up to 30 for the panel to answer. If either fails it deletes both, and the panel stays where it was.
- A record that already exists on that name refuses it, unless it points at this server.
- It is a change of the panel's address, with the same effects: every sign-in ends, and passkeys, browser notifications and AI clients must be set up again. See [Panel address and certificates](/operations/panel-address-and-certificates). Ask before doing it.
- The server needs no open port, and servers added later work through the tunnel.

### While it is on

- `setPanelUrl` is refused: `The panel is served through a Cloudflare Tunnel.` The address changes with `setPanelTunnel`.
- A new address in the same Cloudflare account keeps the tunnel. In another account Deplo makes a new one and deletes the old one.

### Turning it off

- It needs another address that answers from the internet, by default the backup address. Behind a router neither may answer: the panel then stays on the tunnel, and nothing is lost.
- Deplo deletes the tunnel and its record. What it could not delete is in **Activity**, as `Cloudflare still has the old tunnel for ...`: delete it by hand in Cloudflare.
- When the panel cannot be opened, a person with root on the server runs `deplo recover panel-address`, which also turns the tunnel off. See [Recovery](/operations/recovery#fix-the-panel-address).

### Errors

| Message | Cause |
| --- | --- |
| `{name} already has a CNAME record in Cloudflare ({content}). Pick an address nothing else uses, or delete that record first.` | The name is in use. Ask before deleting: it can be a live site |
| `The tunnel did not connect to Cloudflare within a minute.` | The server does not reach the internet, or a firewall blocks outgoing connections |
| `Give the panel another address to move to first` | No other address was given to turn it off |
| `{hostname} only reaches the panel through the tunnel. Pick another address.` | The same address was given to turn it off |
| `Cloudflare refused this token for the panel's tunnel.` | The token is from another account, or lacks a permission above |
| `Deplo did not install the proxy on this server, so it cannot run a tunnel here.` | The server uses a proxy of its own |
