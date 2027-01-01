### Limits the installer uses
| Check | Stops | Warns |
| --- | --- | --- |
| Free disk on `/` | Under 8 GB (4 GB on an update, 5 GB for another server) | Under 30 GB |
| RAM | Never | Under about 4 GB |
| CPU cores | Never | Fewer than 2 |
| Processor | Not `x86_64` or `aarch64` | |
| systemd | Another server needs it | On Deplo's server: the panel runs, but no apps |
| Bash | Older than 4 | |
| Docker | Installed but not answering, or no Compose v2 | |
| Ports 80, 443 and 3000 | Held by another program | |

`--check` prints all of them and changes nothing. `--force` skips them, except a missing Compose v2.

### Sizing
- Deplo itself needs about 1 GB of RAM. The rest is for builds and apps: one big Next.js build can take 2 GB or more.
- Images and build caches fill the disk. [Cleanup](/operations/servers/cleanup) removes old ones.
- A server of type **Backups** needs no Docker, only disk.

### Docker
- The installer adds Docker on Ubuntu, Debian, Raspberry Pi OS, Fedora, CentOS, RHEL, Rocky, AlmaLinux and Oracle Linux. Elsewhere Docker with Compose v2 must be there first.
- It also adds Buildx. Without it, apps do not build.
- Docker 25 or newer keeps an app online during a redeploy.
- A server has room for about 31 Docker networks with the default settings. `could not find an available ... address pool` means they ran out: clean up, or set `default-address-pools` in `/etc/docker/daemon.json`.

### Network
| Direction | Ports | For |
| --- | --- | --- |
| In | 80, 443 | Apps, the panel, certificates |
| In | Any port an app or database publishes | Only when the user publishes one |
| Out | 443 to `ghcr.io`, `download.docker.com`, `raw.githubusercontent.com` | Install and updates |
| Out | 443 to Let's Encrypt | Certificates |
| Out | 443 from every other server to the panel | The agent's connection |

- No inbound port for Deplo itself and no SSH. Port 3000 of the panel's machine listens on `127.0.0.1` only.
- Let's Encrypt checks port 80. A closed one leaves the app with a certificate warning.
- To reach the panel with 80 and 443 closed: `ssh -L 3000:localhost:3000 root@203.0.113.10`, then open `http://localhost:3000`.

### Files worth a copy
- `/opt/deplo/.env`: without `DEPLO_SECRET`, saved secrets cannot be read.
- `/opt/deplo/backups/`: database dumps from before updates.
- The recovery key of each backup destination.

See [Recovery](/operations/recovery).

### Ask before
Changing `/etc/docker/daemon.json` or restarting Docker: every container on that server stops for a moment.
