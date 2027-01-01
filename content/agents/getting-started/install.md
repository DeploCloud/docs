### What the installer does
- `https://deplo.build/install.sh` needs root. Piped without root, it stops and prints the `| sudo bash` form.
- It checks the machine, installs Docker, Docker Buildx and `git` when missing, then starts the panel, its PostgreSQL and the proxy from `/opt/deplo/docker-compose.yml`, and adds the machine as the first server.
- Run again, it updates: data and secrets stay. An interrupted install is finished.
- Full list of options and files: [Installers](/reference/installers).

### Run it without a person
```bash
curl -fsSL https://deplo.build/install.sh | bash -s -- --plain --yes
```

- `--plain` gives ASCII output with no colour. `--yes` takes every default.
- Read two lines of the output: `Dashboard`, the panel's address, and under `Next` the link that ends in `/setup?key=`.
- The full transcript is `/var/log/deplo-install.log`. An error ends with `The install failed during: <step>`, and the same command picks up where it stopped.

### The address
- With no domain: `https://deplo-<IPv4 in hex>.deplo.site`, two hex digits per number. `203.0.113.10` is `deplo-cb00710a.deplo.site`.
- With `--domain deplo.example.com`, the free address stays as the **Backup address**. It can be turned off in the panel.
- `--domain https://deplo.example.com/` is cleaned to the hostname. An IPv4 is accepted too: HTTPS with Deplo's own certificate, and the browser warns.
- A domain that does not resolve yet is a warning, not a stop. The certificate arrives once the record is right.

### The setup link
- It works until the first account exists. Treat it as private: give it to the user once, and never open it yourself.
- **That setup link isn't valid**: the address has no key or a wrong one. Run the installer again for a new link.
- The first account is the instance owner. Password: at least 8 characters.

### When a host already installed Deplo
The host created the account with a temporary password (`--owner-email`, `--owner-password`). The first sign-in asks for a new password and a team name.

### Checks that stop the install
| Output | Fix |
| --- | --- |
| `this has to run as root` | `sudo bash`, or sign in as root |
| `Unsupported architecture` | Only `x86_64` and `aarch64` |
| `Only N GB free on /.` | Free 8 GB at least, 4 GB for an update |
| `Port 80 is already in use` (or 443, 3000) | Another program holds it. Ask the user before you stop it |
| `Docker ... is installed but its daemon is not answering.` | `systemctl start docker` |
| `` Docker Compose v2 (`docker compose`) is missing. `` | Update Docker. `--force` does not skip this |
| `Cannot reach: ghcr.io` | Allow outgoing HTTPS |

RAM under 4 GB, one core, under 30 GB free and no systemd are warnings. Without systemd the machine runs the panel but no apps.

### Dokploy or Coolify on the same server
The installer asks `Migrate off ... and let Deplo replace it? [y/N]`. No: nothing is installed. `--yes` does not answer it, only `DEPLO_TAKEOVER=dokploy` or `DEPLO_TAKEOVER=coolify` does. **Ask the user, and tell them to take a snapshot first**: the other panel is removed at the end.

### Ask before
Installing on a server that already runs something, stopping a program that holds a port, and a takeover.
