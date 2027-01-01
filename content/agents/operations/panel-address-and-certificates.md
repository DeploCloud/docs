### Panel address

- Instance admin, and GraphQL only: there is no MCP tool of its own.

| Do | GraphQL |
| --- | --- |
| Which record it needs, and where it points | `panelDns(address)` |
| What the move breaks | `panelAddressImpact(url)` |
| Move it | `setPanelUrl(url)` |
| Backup address on or off | `setPanelFallback(enabled)` |

- The panel is always HTTPS. A path, a login or an IPv6 address is refused.
- An IPv4 address works, with a browser warning and without passkeys.
- **The move is tried and undone.** If the new address does not answer, the panel stays where it was: `{error}. The panel is still on {address}.`
- While the Cloudflare Tunnel is on, `setPanelUrl` is refused: see [Cloudflare Tunnel](/operations/cloudflare-tunnel).
- The panel has no setting for the Let's Encrypt email.

### What a move breaks

Ask before `setPanelUrl`, and read these to the person:

- Every sign-in ends.
- Passkeys stop working: each person adds a new one.
- Browser notifications stop: each person turns them on again.
- Connected AI clients must connect again, with the new address. That includes you.
- Deploy hooks and invite links keep the old address: copy them again.
- Git webhooks added by hand keep the old address too. The panel does not list them.
- The proxy of that server restarts: its sites are offline for a few seconds.

Other servers follow by themselves.

### Backup address

- `deplo-<ip in hex>.deplo.site`, on by default. It cannot be turned off while it is the panel's only address.
- On a server with a private IP it has no trusted certificate, so the browser warns.
- When neither address opens, a person with root on the server runs `deplo recover panel-address deplo.example.com`, then `deplo restart`. `-` instead of the domain goes back to the generated address. See [Recovery](/operations/recovery#fix-the-panel-address).

### Certificates

- GraphQL: `certificates`, `addCertificate(input, access)`, `setCertificateTeams(id, access)`, `removeCertificate(id)`, for an instance admin. `certificateForHostname(name)` is open to any member. No MCP tool.
- PEM only, the site's own certificate first and the intermediates after it. The key has no passphrase.
- A wildcard covers one level: `*.example.com` covers `app.example.com`, not `api.app.example.com` and not `example.com`.
- A new domain the certificate covers can use `certProvider: "custom"`. An existing one is switched by hand, with `update_domain`.
- A certificate that covers every name of an older one replaces it and keeps its teams.
- Nothing renews it. The alert `certificate_expiring` starts 21 days before the end.
- Deplo installs it only on servers with a domain it covers. Each install restarts that server's proxy for a moment.
- Installing needs Docker Compose 2.23.1 or newer on the server. A failure is in **Activity** as `Could not install TLS certificates on {server}`, and is tried again when the server reconnects.
- Tunnel domains and `deplo.site` addresses never use it.

### Errors

| Message | Do |
| --- | --- |
| `That chain is upside down.` | Put the site's certificate first |
| `That private key does not belong to that certificate` | Use the key of this certificate |
| `That certificate expired on {date}.` | Renew it where it was issued |
| `could not read that private key` | Paste PEM text, without a passphrase |
| `A certificate that covers {host} belongs to other teams.` | An instance admin shares it with the team |
| `these domains still use it: {names}` | Switch those domains first |
