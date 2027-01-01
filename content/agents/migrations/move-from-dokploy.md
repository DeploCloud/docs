The run itself, what stops and the takeover are in [Migrations](/migrations).

### The key

- One key reads one organization. Several organizations: one key each, queued in one session.
- A read-only key is refused at **Connect**, because values would arrive hidden and nothing could be stopped.
- Dokploy answers on port 3000 unless it is behind a proxy. Deplo adds `/api` to the address by itself.

### What arrives

| On Dokploy | In Deplo |
| --- | --- |
| Application with a repository | App with the same repository and branch |
| Application from an image | App running that image. A custom command is not carried |
| Compose service | Compose app, its file kept inline |
| Compose file that only builds its own repository | App built from that repository, pushes keep deploying it |
| PostgreSQL, MySQL, MariaDB, MongoDB, Redis | The same engine, with its data |
| Volumes and directory mounts | Volumes, with their data |
| File mounts | Files under **Storage** |
| Variables of a project or an environment | Shared variables, linked to the apps that used them |
| Domains, basic auth, limits | **Domains**, **Access**, **Resources** |
| Schedules | Cron jobs, switched off for the app |

### Edge cases

- Variables arrive plain: Dokploy has no secret flag.
- Dokploy never hands over registry passwords, uploaded code or SSH keys. The report names each app that needs one. Deplo clones over https, so a repository cloned over SSH needs a git connection.
- An image in a registry on the old machine's own `localhost` cannot be pulled from here.
- A compose service with `build:` is reported as blocking: give it an image, or make it an app of its own.
- If Dokploy does not hand over a compose file, the app arrives with nothing to deploy and the report says so.
- Traefik middleware written in an app's own file, and LibSQL databases, have no equivalent.

### Messages

| Message | Cause |
| --- | --- |
| `This API key can only read` | The key has no write access |
| `Dokploy stopped accepting this API key` | Its rate limit was reached, or it was revoked. Run again after fixing it: what arrived is skipped |
| `Nothing is listening at` | Wrong port |
| `did not answer within 15 seconds` | The panel is slow or a firewall drops the connection |
| `answered with a redirect` | Use the address the message names |
