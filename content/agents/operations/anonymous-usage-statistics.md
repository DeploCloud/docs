### Operations

Instance admins only. `usageReport` returns the exact report that would leave now, the instance id and when the last one left. `setUsageReportsEnabled` turns it on or off. Activity records the change.

### What is in the report

- A random instance id, the version of Deplo and of each server agent, how Deplo was installed, days since the first report.
- For each server: agent version, Docker version, processor architecture, and its role.
- Counts: teams, users, servers, environments, previews, backup schedules, apps by source, databases by engine, backup destinations by kind.
- Whether five features are in use: MCP, a two-factor policy, passkeys, a Git provider, a notification channel.

Never a name, an email, a domain, an IP address, a repository or an error message.

### Behaviour

- On by default, at most once a day, never before the instance has an owner.
- The instance id is created at the first send. Turning the statistics off deletes it, and turning them on again makes a new one. So copy it before, if past reports have to be erased.
- `DO_NOT_TRACK` in the environment of the `deplo` container turns it off and locks the switch. Any value counts, except empty, `0` and `false`. The installer does not keep it: an update writes the compose file again without it. Use the switch for a lasting choice.

### Security updates

- A different feature, with no switch.
- To OSV.dev: ecosystem, name and version of each package found in the images of the apps.
- To FIRST, once a day: only the CVE ids found.
- Servers used as a migration source are left out.
