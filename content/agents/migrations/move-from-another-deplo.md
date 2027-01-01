### Whole Deplo

Refused unless all of these hold:

- the same version and the same profile (Standard or Hosting) on both;
- the old Deplo opens on `https://` with a valid certificate;
- the new Deplo has a panel address, one team, one person, no apps and no databases;
- every old server has a server here that can do its job, and none of them is an old one. The default is the new machine.

Facts:

- The code starts with `dmove_`, is shown once and lasts 60 minutes. After **Connect** it no longer expires and works only for that Deplo. Creating a new one cancels the old one.
- Order: the database of Deplo, then every app and database, one at a time, databases first. Everything on the new Deplo is replaced and everybody signs in again.
- On the old Deplo an app with data pauses only while it is copied. If the new Deplo disappears, it starts again by itself within about two minutes. Nothing is stopped for good and nothing is deleted.
- Apps arrive in the version they run, without a build, except apps built on a server other than the one they run on: those are built again.
- An app that was stopped stays stopped. Cron jobs and scheduled backups wait for **Turn on**, so only those are safe from running twice.
- Arrives: people with two-factor and passkeys, roles, API tokens, deploy hooks, git connections, registries, notification channels, certificates, backup schedules and history, branding.
- Does not arrive: sessions, pull request previews, screenshots, Cloudflare tunnels, dedicated IPs, the update history, backup archives on a server's disk, folders that belong to the old server's system (the report lists them).
- Passkeys and webhook addresses work again only if the old address points at the new Deplo. Otherwise set them up again.
- The progress page `/moving/<id>` opens without signing in and lets anyone who has it retry: treat it as private. **Skip** and **Finish without the old Deplo** need an instance admin; so does **Cancel move** once the database is copied.
- **Cancel move** is refused when the move is done. It deletes everything on the new Deplo, which goes back to its first setup.
- **Finish without the old Deplo** is refused while the old one still answers. Apps whose data never arrived are left out.
- States: `connected`, `copying`, `deploying`, `failed`, `done`, `cancelled`. Per app: `waiting`, `copying`, `done`, `failed`, `skipped`.
- GraphQL, instance admin: `createMoveCode`, `cancelMoveCode`, `connectDeploMove`, `startDeploMove`, `retryDeploMove`, `cancelDeploMove`, `skipDeploMoveWorkload`, `finishDeploMoveWithoutSource`, `resumeMoveSchedules`. Those that start, retry, cancel, skip or finish are refused over MCP.

### Some teams

It is an import: what stops, the run states and undo are in [Migrations](/migrations). Differences:

- No machine to install on. The old Deplo sends the data itself.
- The token must be unscoped or cover the whole team. Least permissions: **Reveal secret values**, **Start & stop apps**, **Start & stop databases**. It can read every secret of that team.
- **Manage members** adds roles and access, **Manage Git connections** the git tokens, **Manage image registries** the registry passwords, **Manage backup destinations** the bucket keys.
- Someone with an account here gets the role back. Someone who registers through a link joins as Viewer. Without **Manage members** everybody is Member.
- Cron jobs keep their switch. With **Keep everything running on the other Deplo** they arrive off, like backups and deploy on push.
- A generated free address gets a new one. Deploy hooks get a new address. API tokens, notification channels and GitHub App links do not arrive.
- The old webhook keeps deploying on the old Deplo until it is removed.

### Ask the person first

Before the switch, which apps must not run twice (bots, queue workers, mailers). Before **Cancel move**, **Finish without the old Deplo** and **Skip**, that the missing data is accepted.
