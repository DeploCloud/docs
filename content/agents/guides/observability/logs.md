### How to read logs

| Way | Call |
| --- | --- |
| MCP | `logs`: `kind` (`app` or `database`), `id`, `lines` 1 to 500 (default 200), optional `container` (Compose service name) |
| GraphQL | `appLogsSnapshot(appId, lines, container)`, `databaseLogsSnapshot(databaseId, lines, container)`, `logsInfo(appId)` |
| HTTP, live | `GET /api/apps/<id>/logs?container&sinceMinutes&timestamps&tail`, server-sent events, `tail` default 500, at most 5,000 |
| Build log | `deployment(id)` in GraphQL, `get_deployment` in MCP |

Permission: **View logs** (`view_logs`). The team-wide picker lists databases only for a member whose role reaches the whole team.

### What is kept

- Only stdout and stderr. An app that writes to a file shows nothing: configure its logger to print, do not look for the file.
- Docker keeps 5 files of 20 MB per container. Older lines are gone, whatever time range is picked.
- The page opens with the last 500 lines per container in the range and holds at most 5,000 lines.
- Time range: 30 minutes, 1 hour, 1 day, 7 days (default and maximum). An instance admin changes the maximum, 1 to 90 days, in **Settings -> Platform -> General -> How long to keep** (`setLogMaxDays`).
- A redeploy creates a new container, and the old runtime log goes with the old one. A crash restart keeps the log, so each failed attempt can be read.

### Several containers

- A Compose app has a container picker. Without `container`, the API reads the app's main one.
- An app with replicas is one merged log, each line tagged `web-1`, `web-2`. Name one container to read a single replica.

### States shown next to the toolbar

Not running, Unhealthy, N restarts, Restart loop, Missing, Stopped (Deplo stopped a restart loop). Click it for the details.

### Messages and their cause

| Message | Cause |
| --- | --- |
| No logs yet | No container: never deployed, or the last deploy failed. Read the build log |
| No output yet | Running, but nothing printed in the range |
| This server is offline | The server does not answer Deplo. Build logs still open, runtime logs do not |
| Too many live logs are open, so a newer one took this one's place | Close another log page, then **Reconnect** |
| That part of the app no longer exists on its server | The container was removed by a redeploy or a Compose change |

**Reconnect** appears only when the stream ended or failed. After a redeploy the page follows the new container by itself.

### Diagnosing a failed deploy

Read the build log first, then the runtime log. A build that passes followed by restarts is a runtime problem: a missing variable, a wrong port, or a database that does not answer.
