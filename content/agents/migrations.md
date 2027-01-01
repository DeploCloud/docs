### Who can do it

- The panel page is for instance admins only. The GraphQL operations need **Create projects** (`create_projects`) for the whole team, and an address on a private network needs an instance admin.
- GraphQL, all beta: `identifyMigrationSource`, `scanMigrationSource`, `startMigration`, `stopMigration`, `revertMigration`, `planMigrationDataMove`, `moveMigrationItemData`, `finishMigration`, query `activeMigration`. No dedicated MCP tool, no CLI.
- `startMigration` returns when the plan is saved, not when the move is over.

### What stops, and when

| Service on the old panel | During the run | After the run |
| --- | --- | --- |
| Has a volume or a server folder, copied | Stopped when its turn comes, one at a time | Stays stopped |
| Has one, and nothing came across | Stopped, then started again | Runs |
| Has none | Never touched | Runs, so there are two once the app is deployed here |

- Downtime of an app is from the start of its copy to its first deploy here. A volume copy has a limit of 7 hours.
- A copy without stopping anything exists only when the source is another Deplo.

### Run states

- Phases: `config`, `data`, `done`. Status: `queued`, `running`, `done`, `failed`, `stopped`, `reverted`, `partly-reverted`.
- One running migration per team. Several teams of one panel run one after another; when one does not finish, the queued ones are cancelled.
- A failure in `config` is undone automatically. A failure in `data` keeps what was created and holds every app whose data is missing.
- **Stop and undo** deletes what the run created, with its data, and starts again what it stopped. What was here before stays, even if the run replaced its data.
- A finished run has no undo button. `revertMigration` deletes what it created and does not start the old services.
- Running again skips what already arrived. Ticking it again replaces its data here, after a confirmation.
- Report and log stay 90 days in **Past migrations**.

### How things land

| On the old panel | Here |
| --- | --- |
| Nixpacks, Railpack, buildpacks, static | Railpack |
| More than one replica | One |
| Published port under 1024 | Not published |
| `sslip.io`, `nip.io`, `traefik.me` addresses | A new `deplo.site` address; kept when the app lands on the same machine |
| Database host in a variable | Rewritten to the new name. Not rewritten inside files or data |
| Security headers | Off on every moved domain |
| Basic auth whose users could not be added | Locked with the user `migration-lock`: add real users in **Access**, then remove it |
| Cron jobs | Created, at most 20 per app, and off until the app's **Cron jobs** switch is on. The report does not say it |
| People | Role Member through a single-use link, or added at once if the e-mail has an account |

- A compose stack with `privileged`, host networking, devices or server folders is not created unless the person running the import has **Bind server folders**. Published ports in a stack need **Publish ports**. Both are in **Settings -> Users**, set by an instance admin.
- Volumes: links that point outside the volume, sockets, pipes and device files are not copied. Ownership is kept.

### Takeover

- The installer asks only on a terminal. Without one, or with `--yes`, it installs nothing and exits. Unattended: `DEPLO_TAKEOVER=dokploy` or `DEPLO_TAKEOVER=coolify`.
- **Take over the machine** stops the old panel and all its containers, moves ports 80 and 443, keeps the certificates, then deletes the panel, its images, networks and directory. Apps' volumes stay on the disk, also with **Start clean**. `/data/coolify/backups` stays.
- If the ports cannot move, the old panel gets them back.
- **Cancel and remove Deplo** works until the ports move, and not while a migration runs. It needs the old panel's key again: keys are wiped when a run ends.
- GraphQL, instance admin: `takeover`, `requestTakeover`, `cancelTakeover`.

### Ask the person first

- Before starting: each app with data goes offline. Ask for a time, and for a snapshot of the old server.
- Before **Deploy anyway** or **Start anyway**: the app starts empty.
- Before **Take over the machine** or **Start clean**: there is no way back without a snapshot.
- Before ticking something already here: its data is replaced.
