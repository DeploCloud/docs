### Operations

Instance admins only.

| To | Use |
| --- | --- |
| Read versions, next update, refusals | `updateInfo`, or MCP `get_instance` |
| Look for a new version now | `checkForUpdates` |
| Update Deplo | `updateDeplo`. **Ask first:** the panel, its API and MCP go away for about a minute |
| Follow it | `runningDeploUpdate`, `deploUpdateLog`, or MCP `read_update_log` |
| See the servers | `fleetAgents`. Retry one: `retryServerAgentUpdate`, or MCP `retry_server_agent_update` |
| Automatic updates | `setAutoUpdates(enabled, prerelease, hour, timezone)`, `postponeAutoUpdate` |
| Channel | `setCanaryReleases(enabled)` |

### Automatic updates

- On by default: a try at 02:00, 03:00 and 04:00, in the timezone of Deplo's machine, else UTC. `hour` is 0 to 23.
- A release waits 24 hours. One with a security fix goes the first night.
- A try is skipped while a deploy builds, or a backup, restore, cleanup, migration, App Store update or a change to an app or database runs.
- After 3 failed nights Deplo waits for a newer version. **Update now** still installs it.
- A release that needs a manual step (`manualUpdate`) never installs by itself.
- On canary they pause until `prerelease` is accepted. Then they install as soon as a version is out, day or night. Going back to stable clears that.
- `DEPLO_AUTO_UPDATE=off` in `/opt/deplo/.env` locks the switch.

### Versions

- `updateInfo.next` is what the button installs. It can be older than `latest`: an update stop that has to come first. The text is `Deplo v... has to come after v..., so Update installs v... first.`
- Changing the channel installs nothing, and going back to stable does not downgrade.
- There is no downgrade from the panel. Only `deplo recover database` goes back, and it loses what changed since.

### Safety

- Before each update Deplo saves its database in `/opt/deplo/backups`, the last three. If that copy fails, the update goes on without it.
- A new version that does not answer is rolled back by itself. `lastRefusedUpdate` has the reason.
- Servers update one at a time. If a new agent does not stay up, the others wait: `Update stopped: the new server agent did not stay up`.
- A failed agent update is retried for 24 hours. Until it is done the server can refuse actions, and its apps keep running.

### Verify the release

Every image has a signed provenance:

```bash
gh attestation verify oci://ghcr.io/deplocloud/deplo:1.0.1 --repo DeploCloud/deplo
```

### Alerts

On by default: **Deplo update available**, **Deplo security fix** (again every 3 days), **Automatic update stopped**. Off: **Deplo updated itself**. They need a notification channel.
