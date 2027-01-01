### Who can do this

Every operation here needs an instance admin. It is a flag on the account, not a team permission.

### Users

- Registration links: one use, 24 hours. They can be copied again or revoked in **Settings -> Users**, under **Pending registration links**. Deplo sends no email.
- With **They join your teams**, the roles on offer are member and viewer, in teams the admin is in. Change the role later in the team's Members.
- Queries: `allUsers`, `userDetail`, `registrationLinks`, `deleteUserImpact`.
- Mutations: `mintRegistrationLink`, `revokeRegistrationLink`, `revokeAllRegistrationLinks`, `updateUserAdmin`, `resetUserTwoFactor`, `resetUserPasskeys`, `deleteUser`.
- `updateUserAdmin` takes the whole state: `isInstanceAdmin` and `suspended` are required. Read `userDetail` first. `newPassword` is optional, and nobody is emailed.
- Account permissions, in every team: **Publish ports** (`canExposePorts`), **Bind server folders** (`canMountHostVolumes`), **Configure Traefik** (`canConfigureTraefik`). An instance admin has all three.
- Nobody can suspend, demote or delete themselves or the instance owner.

### Before deleting a user

Call `deleteUserImpact` and show the result to the person who asked.

- Teams with no other member are always deleted, with their apps, databases and volumes.
- Kept unless you ask: apps they created (`deleteCreatedApps`), folders and projects they own (`deleteOwnedWorkspaces`), teams they founded with others in them (`deleteFoundedTeams`). All three are false by default. A kept team passes to its longest-standing owner, or member.
- Their API tokens stop at once.
- It can't be undone. Suspending can.

### Teams

| Action | Mutation | Notes |
| --- | --- | --- |
| Suspend | `suspendTeam` | Apps and databases stop, members can't change anything, data and backups stay |
| Reactivate | `reactivateTeam` | |
| Close | `closeTeam` | Stops now, deletes with its data after the grace period |
| Cancel closure | `cancelTeamClosure` | The team stays suspended until `reactivateTeam` |
| Grace period | `setTeamClosureGraceDays` | 7 days by default, 0 to 365. 0 deletes at once |
| Limit permissions | `setTeamCeiling` | The most any member can do, owners included |
| Set limits | `setTeamQuota` | CPU, memory, disk, apps, databases. They stop nothing |

One app alone: `suspendApp`, `reactivateApp`. **Ask before closing a team.**

### Instance owner

- One account, created at setup. `transferInstanceOwner` is for the owner only: another instance admin, the owner's password, and a two-factor code when it is on.
- Owner lost: `deplo recover owner <user>` on the machine, see [Recovery](/operations/recovery).

### Instance settings

- `instanceSettings`, or the MCP tool `get_instance`.
- How long to keep: logs 7 days (1 to 90), deployments 100 per app (10 to 1000), activity 365 days (30 to 3650). `setLogMaxDays`, `setHistoryRetention`. The live deployment and the ones to roll back to always stay. Logs rotate by size too, so an old range can be empty.
- `setDefaultLocale` also sets the language of team notifications.
- **Save metrics on server** is on by default, in the **Monitoring** page's options. It needs **Change monitoring settings** (`manage_monitoring`) and an instance admin: `setSaveMetrics`.
