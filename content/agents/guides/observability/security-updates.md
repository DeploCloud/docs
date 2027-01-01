### Tools

| Task | MCP | GraphQL | Permission |
| --- | --- | --- | --- |
| Every app and database with updates | `list_security_updates` | `securityUpdatesOverview` | **View the team** (`view`) |
| One app or database, in detail | `list_security_updates` with `appId` or `databaseId` | `securityUpdates(appId, databaseId)` | `view` |
| Ignore | `ignore_security_update` | `ignoreSecurityUpdate` | **Ignore security updates** (`ignore_security_updates`) |
| Stop ignoring | `unignore_security_update` | `unignoreSecurityUpdate` | same |

Only an Owner can ignore by default: Member and Viewer do not have it.

### What is counted

- The number on the banner and the alert count only flaws already used in attacks or critical, and only when the team can apply the fix. Important ones are listed under **Less urgent** and never counted.
- Left out on purpose: system packages of an image, language toolchains (Go's standard library, pip, setuptools, wheel) and copies bundled inside another package.
- **Build only** rows come from development dependencies. They never run, so they are not urgent.
- The checks are always on. There is no switch in the panel. What leaves the server: [Anonymous usage statistics](/operations/anonymous-usage-statistics#security-updates).

### When it checks

A check starts about 20 seconds after a deploy. Everything is checked again every 6 hours, so a new flaw can take that long to show.

### How each fix is applied

| Text of the row | Fix |
| --- | --- |
| Update X to Y in your code | Edit the manifest, install so the lockfile changes, commit both, push |
| Pulled in by P: add an override for X Y | An override. Remove it once P asks for a fixed version itself |
| Update P: the fix for X is a new major version | Update P, not X: an override could break P |
| A newer build of this image fixes N known flaws | Redeploy with the newer image: **Update** in the panel, or a deploy of the app |
| Version T is available | Change the image tag in **Settings -> Deployments**, or the Compose file |
| Waiting on the image's maintainers | No fixed image exists yet |

- Where overrides go: bun and npm read `overrides` in `package.json`. Current pnpm reads `overrides:` in `pnpm-workspace.yaml`, and ignores `pnpm.overrides` in `package.json`.
- An app from the App Store shows image fixes as waiting: they come with the app's next update.
- Updating a database's image restarts it and keeps its data. Ask the user first: apps lose the connection for a moment.

### Ignoring

- 30, 90 (default) or 180 days, with an optional reason of up to 500 characters. Pass every `vulnId` of a package to ignore the whole update.
- It is written in [Activity](/guides/team/activity). When the time is up it counts again.
- Never ignore on your own initiative: ask the user for the reason.

### Alert

**Security update available** is on by default, for running apps and databases. Each flaw is announced once per app or database: it does not repeat while the update waits.
