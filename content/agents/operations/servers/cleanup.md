### Running it

- `runCleanupNow(serverId)`, or the MCP tool `run_cleanup`. Instance admins only. It returns at once and works in the background: read the result in Activity.
- The same button is **Clean up** in **Monitoring**, under **Disk**.
- A migration source is never cleaned: `servers.cleanup.migrationSource`.

### When it runs by itself

- Every night at 04:00 UTC on every server. A night that was missed is made up for.
- From 85% of the disk, at most once an hour.
- After each deploy, only old images of apps and the build cache.

None of this can be changed.

### What goes

| What | Rule |
| --- | --- |
| Build cache | Always |
| Old images of an app | All but its **Rollbacks kept**. Down to one when an automatic run finds the disk almost full |
| Untagged images | Unused for a day |
| Other unused images | Unused for a day, and only when their registry still has them. An image built by hand on the server stays |
| Volumes | Only empty ones that Deplo made, and build caches |
| Leftovers | Config files and networks of deleted apps and databases |

### What stays

- Anything a container uses, stopped containers included.
- Named volumes with data, and every unnamed volume.
- Bind folders and backup files.

### When it is not enough

- `serverDiskUsage` says what takes the space on a server.
- Deleting data is never the cleanup's job. **Ask before removing an app, a volume or a backup** to make room.
- A failed cleanup sends the alert **Cleanup failed** (`cleanup_failed`).
