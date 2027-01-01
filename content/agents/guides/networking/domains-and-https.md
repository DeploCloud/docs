### Tools

| Do | MCP tool | GraphQL |
| --- | --- | --- |
| List domains and their state | `list_domains` | `domains(appId)` |
| Add | `add_domain` | `addDomain(appId, name, config)` |
| Change | `update_domain` | `updateDomain(id, patch)` |
| Check the DNS now | `verify_domain` | `verifyDomain(id)` |
| Make it the main address | `set_primary_domain` | `setPrimaryDomain(id)` |
| Remove | `remove_domain` | `removeDomain(id)` |

- Every write needs `manage_domains` (**Manage domains**). Reading needs `view`.
- `add_domain` takes `appId`, `name`, `service`, `port`, `certProvider` (`none`, `letsencrypt`, `custom`), `pathPrefix`, `stripPrefix`, `securityHeaders`, `corsOrigins`.
- On an app with more than one service, `service` and `port` are both required.
- `proxied`, `tunnel`, `www`, `middlewares` and `entrypoint` are not in the MCP tool. Set them with `DomainConfigInput` in GraphQL, through `graphql_mutate`.
- Pass `certProvider: "letsencrypt"` for HTTPS: when it is left out the domain is plain HTTP, a `deplo.site` name included. Only a name proxied by Cloudflare gets `letsencrypt` anyway.
- A change applies at once to a running app.

### Add a domain from start to end

1. `add_domain` with `certProvider: "letsencrypt"`.
2. Tell the person which record to create: type A, the domain as name, the server's public IPv4 as value. Add an AAAA only if the server has a public IPv6.
3. When the record exists, call `verify_domain`. **Do not wait for Deplo to notice**: an unresolved domain is checked again only while someone has the app's **Domains** tab or **Overview** open. The server itself re-checks only domains that are already valid, every 12 hours.
4. Done when the status is `valid` or `cloudflare`.

### States

| Value | In the panel | Meaning |
| --- | --- | --- |
| `valid` | **Valid** | The record points at the server. The domain is routed |
| `cloudflare` | **Proxied** | The record is a Cloudflare address. Routed, but the server behind it cannot be confirmed from DNS |
| `pending` | **Pending** | No A and no AAAA at the domain's own name servers, or they did not answer |
| `misconfigured` | **Misconfigured** | An A or AAAA that is neither the server's nor Cloudflare's |

- A wrong AAAA beside a correct A is `misconfigured`, and Let's Encrypt fails on it too: delete the AAAA or correct it.
- `proxied: true` (**Behind a proxy**) routes the domain without a DNS check. It is for a CDN other than Cloudflare.
- A domain that already worked stays online when its DNS changes. The alert `domain_dns_drift` (**Domain points elsewhere**) tells the team.

### Certificates

- Let's Encrypt checks the domain over HTTP on port 80, so port 80 must be open to the internet.
- A team can have 50 Let's Encrypt domains, open previews included. Past it: `This team has reached its limit of 50 Let's Encrypt domains`.
- `custom` uses a certificate an instance admin uploaded. Without one that covers the name, the browser warns. See [Panel address and certificates](/operations/panel-address-and-certificates).
- **Cloudflare** in the **Certificate** list is only for a domain behind Cloudflare's proxy. `letsencrypt` works there too, and is what Deplo picks.
- Deplo reads Cloudflare's SSL mode every 12 hours and on `verify_domain`, and follows it unless the certificate is `custom`:

| Cloudflare SSL mode | Certificate becomes |
| --- | --- |
| Flexible | `none` |
| Full | `letsencrypt`, if it was `none` |
| Full (strict) | `letsencrypt` |

A redirect loop is Flexible in Cloudflare with HTTPS on the server. Ask the person to choose Full (strict), then call `verify_domain`.

### Options

- **Path**: two domains can share a hostname with a different `pathPrefix`, on two apps of the same team too. The longest path wins. It starts with `/`. `stripPrefix` removes it before the app sees the request.
- **www redirect**: only for a name that has a `www` twin, with no path and no tunnel. The twin is added as its own domain and needs its own DNS record.
- **Security headers** send `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` and `Referrer-Policy: strict-origin-when-cross-origin`. On by default.
- **Allowed origins** (`corsOrigins`): up to 20, scheme and host only, or `*`. `Access-Control-Allow-Credentials` is never sent: an app that needs cookies across sites sets CORS in its own code.
- **Middlewares** name Traefik middlewares that already exist on the proxy.
- **Basic auth**: `list_basic_auth_users`, `set_basic_auth_user`, `remove_basic_auth_user`, with `manage_basic_auth`. It covers every domain of the app within seconds, with no redeploy. Removing the last login opens the app to everyone: ask first.

### Free addresses

- **Generate** makes `<app>-<word>-<ip in hex>.deplo.site`. With an App addresses domain it is `<app>-<word>.apps.example.com`. The address Deplo makes with a new app has HTTPS, one from **Generate** has the certificate you pick.
- App addresses is one setting for the whole instance: `setGeneratedDomainZone(zone)`, instance admin. Apps that already have an address keep it.
- When a server's IP changes, its `deplo.site` addresses follow.
- An app on a server behind a router: an instance admin sets [Free domains point at](/operations/servers/settings#free-domains-point-at) to the public address.

### Errors

| Message | Cause |
| --- | --- |
| `Domain already added`, `This domain is already added with that path` | An app on this instance has this hostname, with the same path: this one, another one of the team, or one of another team |
| `is already routed by another app - remove it there first.` | The `www` redirect needs the other spelling of the name, and another app has it |
| `is already routed by another team on this Deplo` | A hostname belongs to one team. Its owner must remove it |
| `is this Deplo's own address` | The panel uses it |
| **This site is not running** (503) | The DNS works and the app is stopped or failed: look at the app, not at the domain |

### Ask first

`remove_domain` and a rename take the address offline at once. Name the domain and wait for a yes.
