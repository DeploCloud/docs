### install.sh: every option
| Option | Environment variable | Effect |
| --- | --- | --- |
| `--domain <host>` | `DEPLO_DOMAIN` | Panel's address, with HTTPS |
| `--email <address>` | `ACME_EMAIL` | Let's Encrypt contact |
| `--version <v>` | `DEPLO_VERSION` | `1.0.1` and `v1.0.1` are the same |
| `--ipv4`, `--ipv6` | `DEPLO_IP_FAMILY` | Kind of address to serve on. IPv4 by default when there is one |
| `--owner-email`, `--owner-password` | `DEPLO_OWNER_PASSWORD` (password) | First account, with a temporary password. The variable keeps it out of the process list |
| `--hosting` | `DEPLO_HOSTING=1` | Ready to host customers. First install only |
| `--no-userns-remap` | `DEPLO_NO_USERNS_REMAP=1` | With `--hosting`: accept a server that cannot separate container users |
| `--check` | | Checks, changes nothing |
| `--yes`, `-y` | | Every default |
| `--force` | | Goes on after a failed check |
| `--plain`, `--no-color`, `--quiet` / `-q` | | Output |
| `--log-file <path>` | `DEPLO_LOG_FILE` | Default `/var/log/deplo-install.log` |
| `--help`, `-h` | | Help |

Variables with no option: `DEPLO_TAKEOVER=dokploy` or `coolify`, `DEPLO_SKIP_NET_CHECKS=1` (no outbound checks), `DEPLO_NAT64_DNS` (DNS64 resolvers, IPv6-only server), `DEPLO_IMAGE` (an image already on the host), `DEPLO_TRACE=0` (shorter transcript). `NO_COLOR` is respected.

### install-agent.sh
- The command comes from **Settings -> Servers -> Add**. It is shown once. Its token works once, for about an hour.
- Options go at the end: `--check`, `--force`, `--ipv4`, `--ipv6`, `--plain`, `--no-color`, `--quiet`, `--help`.
- Needs root, systemd, `curl` and `sha256sum`. Under 5 GB free it stops, under 30 GB it warns.
- `This machine is already connected to Deplo as a server.`: remove the old agent first, see [Remove or uninstall](/operations/remove-a-server-or-uninstall).
- Logs: `/var/log/deplo-agent-install.log`, then `journalctl -u deplo-agent -f`.

### uninstall.sh
- Without `--yes` it prints what it would do and changes nothing. It never removes Docker. Log: `/var/log/deplo-uninstall.log`.
- `--agent-only` removes the agent and keeps `/opt/deplo`. On Deplo's own machine it also removes the proxy: the panel is then reachable only on port 3000 of the machine, until `install.sh` runs again.
- `--purge-data` deletes volumes, built images, app files and `/opt/deplo` with its `.env` and `DEPLO_SECRET`. `--purge-backups` deletes `/data/backups`.

### What install.sh writes
| Path | Holds |
| --- | --- |
| `/opt/deplo/.env` | Secrets and settings, mode 600. Kept by every update |
| `/opt/deplo/docker-compose.yml` | The panel's stack. **Rewritten by every update**: a manual edit is lost |
| `/opt/deplo/traefik/`, `/opt/deplo/acme/acme.json` | Proxy settings and certificates |
| `/opt/deplo/backups/` | Database dumps taken before updates, newest 3 |
| `/usr/local/bin/deplo` | The `deplo` command |
| `/etc/docker/daemon.json` | Adds address pools unless `default-address-pools` is set. Old file: `daemon.json.deplo-bak` |

Docker is not restarted while containers run.

### The deplo command
`deplo update`, `deplo logs [lines]` (200 by default), `deplo restart`, `deplo recover [command]`. See [Recovery](/operations/recovery).

### Updates
An update dumps the panel's database first. If the new version does not answer, the old one is put back.

### Settings of the panel
| Variable | Where | Effect |
| --- | --- | --- |
| `DEPLO_AUTO_UPDATE` | `/opt/deplo/.env` | `off`, `false`, `0` or `no`: no automatic updates, and the switch is locked with "Whoever runs this install manages Deplo's updates." |
| `DO_NOT_TRACK` | `environment:` of the `deplo` service | Any value except empty, `0` and `false` turns usage statistics off |
| `DEPLO_TEMPLATES_API_URL` | same | App Store source. Default `https://templates.deplo.build` |
| `DEPLO_TEMPLATES_PUBLIC_KEY` | same | Key of a mirror that signs its own releases |
| `DEPLO_CERT_RESOLVER` | same | Default `letsencrypt` |
| `DEPLO_CLOUDFLARE_CERT_RESOLVER` | same | Default `cloudflare`. The installer does not create that resolver |

Apply with `docker compose ... up -d`, as on this page. It restarts the panel, not the apps. What is under `environment:` must be added again after every update. Usage statistics also have a switch in the panel: see [Anonymous usage statistics](/operations/anonymous-usage-statistics).

### Ask before
`--force`, a takeover, `--purge-data`, `--purge-backups`, and any edit of `/opt/deplo/.env`. Never change `DEPLO_SECRET`: saved passwords and variables become unreadable.
