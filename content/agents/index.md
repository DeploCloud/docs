### How to read this manual
- `https://deplo.build/docs/llms.txt` lists every English page, by section, with its Markdown address.
- Every page is Markdown at its address plus `.mdx`: `https://deplo.build/docs/guides/deploy/from-git.mdx`. This page is `https://deplo.build/docs/index.mdx`. Other languages: `https://deplo.build/docs/it/guides/deploy/from-git.mdx` (`it`, `es`, `de`, `fr`, `pt-br`).
- The first part of a page is what the user reads. **Details for agents** is in the `.mdx` address only, and only in English.
- The manual describes the current version. Panel labels are in bold, in the user's language on a translated page.
- Point a user to the page's address without `.mdx`.

### The parts
- **Deplo**: the panel and its PostgreSQL database, in `/opt/deplo` on one server. It keeps settings: teams, apps, domains, variables, deployment history and logs of deploys.
- **Server agent**: `deplo-agent`, a systemd service on every server. It connects out to Deplo, so a server needs no SSH access and no inbound port for Deplo. It starts containers with Docker.
- **Proxy**: Traefik on every server that runs apps. It answers on ports 80 and 443 and gets Let's Encrypt certificates.
- The machine that runs Deplo is a server like the others, and the only one that cannot be removed.
- Servers belong to the instance, not to a team. An instance admin chooses which teams may use each one.

### What stays on the server
App containers, built images, volumes, database data and container logs stay on the server that runs them. Deplo reads container logs and samples metrics through the agent. Files and databases leave a server only when somebody moves the app, builds on a build server, or sends a backup to a destination elsewhere.

### Server types
| Type | `ServerRole` | Does |
| --- | --- | --- |
| **Everything** | `everything` | Builds and runs apps. The default |
| **Build** | `build` | Builds for other servers, runs no app |
| **Backups** | `storage` | Holds backup files. Needs no Docker |
| Migration source | `import` | Added only to import apps from another platform |

### Server status
| `ServerStatus` | Shown as | Means |
| --- | --- | --- |
| `provisioning` | **Provisioning** | The install command has not run yet, or has not finished |
| `online` | **Online** | Connected. Docker answers, except on a Backups server, which needs none |
| `warning` | **Degraded** | Connected, but Docker does not answer: deploys fail |
| `offline` | **Offline** | Not connected: machine off, no internet, or agent stopped |
| `error` | **Error** | It answered with an error, or its certificate is expired or not the expected one |

### App status
- Stored (`AppStatus`): `active`, `building`, `queued`, `starting`, `stopping`, `restoring`, `idle`, `error`. `error` is the result of the last deploy, and the old version may still be online. It clears by itself once the containers are seen running.
- Worked out from the containers, only while the stored status is `active`:

| Shown as | Means |
| --- | --- |
| **Restarting** | A container is in a restart loop |
| **Offline** | No container runs, or the server does not answer |
| **Unhealthy** | The health check fails |
| **Not answering · restarts paused** | It failed its health check too often, and Deplo stopped restarting it |

- **Not deployed**: never deployed. **Stopped** is `idle`.
- Deployment: `queued`, `building`, `ready`, `error`, `canceled`.

### Words
| Word | Means |
| --- | --- |
| Activation link | Lets somebody whose account an admin created choose a password. 7 days, single use |
| App | The unit that deploys: a repository, an image, an upload or a Compose file. Not a service, not a project |
| Backup, Restore point | A schedule (what, where, when, how many to keep), and one finished copy |
| Backup destination | An S3 bucket, or a folder on a server |
| Backup address | The free address of the panel, kept when it has its own domain |
| Bind | Storage that mounts a folder of the server. Needs the **Bind server folders** grant |
| Capability | The API's word for a permission |
| Deploy hook | A URL that deploys one app, called with an API token |
| Environment | Production, Preview or another, inside a Project. Has its own apps and shared variables |
| File | Storage that holds one config file written in the panel |
| Folder | A group of apps, with its own access. Can hold folders. Does not separate networks |
| Git connection | A team's access to GitHub, GitLab, Bitbucket or Gitea |
| Instance admin | Manages **Servers**, **Users** and Deplo's settings, across teams |
| Instance owner | The first account. Another admin cannot demote, suspend or delete it. The role can be transferred |
| Instant URL | The free address of an app, like `shop-amber-cb00710a.deplo.site` |
| LiveSwap | A redeploy that keeps the old version online until the new one answers |
| Migration source | A server added to read apps from another platform |
| Origin | The extension for hosting providers |
| Passkey | Sign-in with a device. Meets a team's two-factor rule |
| Preview override | A variable with another value in pull request previews |
| Primary domain | The address shown for an app |
| Primary owner | Who created a team. Nobody else can remove them from it |
| Project | A group of apps split by Environment. Projects do not nest |
| Recovery key | The file that decrypts the backups of one destination without Deplo |
| Registration link | Lets a new person create an account. 24 hours, single use |
| Replica | One of several running copies of an app |
| Role | A named set of permissions. An edit reaches every member who has it |
| Rollback, Rewind | Run an earlier deployment's image again, with today's settings |
| SafeCheck | The check for security updates of apps |
| Secret variable | A variable whose value cannot be read back once saved |
| Security update, Security fix | A fix for an app's dependencies, and a Deplo release that fixes Deplo |
| Shared variable | One variable linked to several apps |
| Team | A workspace with its own apps, databases, domains, variables and members |
| Update stop | A Deplo release that must be installed before a newer one |
| Volume | Storage that Deplo creates and keeps for an app |

### Act on an instance
- **MCP**: `https://deplo.example.com/api/mcp`, see [AI agents](/guides/integrations/mcp-server). Call `whoami` first, then `find` to locate anything by name in every team.
- **GraphQL**: `https://deplo.example.com/api/graphql`, see [API tokens](/guides/integrations/api-tokens).
- Each call acts in one team. A token does at most what its owner can do in that team. A refused permission is an answer: tell the user which one is missing.
- Saving a setting does not deploy. Call `deploy_app` when the user wants it live.

### Ask before
Deleting an app, a database, a volume, a backup or a project; restoring a backup; moving something that serves visitors; anything that changes who has access.
