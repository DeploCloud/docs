### Access

- Connecting, changing or disconnecting a domain needs a person signed in to the panel. An API token is refused, and there is no MCP tool: send the person to **Settings -> General**.
- GraphQL for a signed-in session: `dnsProviders`, `dnsProviderTeamChoices`, `checkDnsProvider`, `saveDnsProvider`, `updateDnsProvider`, `removeDnsProvider`.
- `autoDnsZones` lists the domains whose records are created for the caller in the active team.
- The person who connects needs `manage_domains` (**Manage domains**) in every team they pick. If they lose it in a team, the connection stops working there.
- Only Cloudflare is supported.

### Token permissions

| Type | Item | Permission |
| --- | --- | --- |
| Zone | DNS | Edit |
| Zone | Zone | Read |
| Account | Cloudflare Tunnel | Edit, only for tunnels |

Without the last one the domain connects and tunnels are refused.

### Use it from a tool

- `add_domain` with a name under a connected domain creates the record. Still pass `certProvider: "letsencrypt"`: without it the domain is plain HTTP.
- To change how Cloudflare serves it, use `addDomain` or `updateDomain` in GraphQL with `config.proxied: true` or `config.tunnel: true`. The MCP domain tools do not have these two arguments.
- With `tunnel: true`, `certProvider`, `entrypoint`, `proxied` and `www` are ignored: Cloudflare serves the HTTPS.
- The first tunnel on a server restarts its proxy: every site on that server is offline for a few seconds.

### Records

- A record that already points at the server is kept and stays the person's: Deplo never deletes it.
- A record that points somewhere else refuses the domain.
- Deplo deletes only what it created, when the domain is removed or renamed and when the app is deleted. If another domain entry uses the same hostname, with another path, the record stays.
- Records follow the app to another server, and follow the server when its IP changes.
- Turning on the www redirect creates the record of the `www` name too.
- **Disconnect** deletes nothing in Cloudflare. Tunnel domains stop answering until the same domain is connected again.

### Errors

| Message | Cause |
| --- | --- |
| `{name} is part of {zone} in Cloudflare. Connect {zone} instead.` | A subdomain was typed |
| `{name} is not in a domain this Cloudflare token can reach.` | The domain is on another account, or the token does not include it |
| `{name} already has an A record in Cloudflare ({content}).` | Someone's record points elsewhere. Ask before deleting it: it can be a live site |
| `{name} is not in a domain connected for automatic DNS, so it cannot use a Cloudflare Tunnel` | `tunnel` on a name no connected domain covers |
| `Deplo does not manage the DNS record of {name}, so it cannot change how Cloudflare serves it` | The record existed before |
| `This token cannot manage Cloudflare Tunnels, and domains under {zone} use them.` | The new token lacks Cloudflare Tunnel: Edit |
| `You can only pick teams where you manage domains` | `manage_domains` is missing there |
| `Cloudflare refused the API token` | Expired, deleted or without the permissions above |
