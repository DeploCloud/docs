### What is checked by default
An app with a domain and no check of its own gets `GET /` on its port every 30 seconds, with a 10 second timeout and 60 seconds of grace after a start. Any HTTP answer counts, a `404` or a `500` too. After 3 failures in a row the app is restarted. An app with no domain and no check is not asked anything: only a crash restarts it.

### The app's own check
| Field | Default |
| --- | --- |
| Interval | 30 s |
| Timeout | 5 s, shorter than the interval |
| Retries | 3 |
| Start period | 10 s |

- **HTTP request**: Deplo asks from outside the container, so it works on any image. A status under 400 passes, redirects included. It never changes routing. **Port** is only for a check that answers on another port than the app's.
- **Command**: runs in the container through a shell and passes on exit code 0. It becomes a Docker health check, and the proxy sends visitors only to a healthy container: while it fails, or while it is still in its first check, that container gets no traffic.
- It applies from the next deploy. With **Restart when it stops answering** off, an HTTP check is not run at all; a command check still decides the routing.
- A Compose app has no **Health check** card: write `healthcheck:` in the file. It behaves like a command check. Error: `A compose stack's health check belongs in its own compose file.`

### States on the dot next to the app's name
Online, Unhealthy, Restarting, `Not answering · restarts paused`, Offline (the server does not answer), Stopped and Error. There is no "Healthy" state for an app. Error is set by a failed deploy, a failed restore, a move that could not copy the data, or the crash guard. An app whose last deploy failed can still serve its previous version.

### Automatic restarts
| Case | Limit | Then |
| --- | --- | --- |
| Runs but does not answer | 5 restarts in 30 minutes, counted per app | Restarts pause, the app keeps running. They resume after a deploy, a manual restart or 30 minutes with no failed check |
| Crashes | 10 restarts in 30 minutes | The app or the database is stopped and set to Error. A deploy or **Start** begins again |

- Each replica is checked on its own, and only the stuck one restarts.
- **Restart when it stops answering** applies from the next deploy. **Restart loop protection** applies at once and exists on databases too.
- Alerts: **App stopped answering**, **App still not answering**, **App keeps restarting**. Activity records each restart and each stop.

### Permissions, API and MCP
- **Configure apps** (`configure_apps`); on a database **Configure databases** (`configure_databases`).
- GraphQL: `updateAppHealthCheck(id, input)`, where `null` removes the check; `updateAppSettings(id, input)` with `restartWhenUnresponsive` and `restartLoopGuard`; `setDatabaseRestartLoopGuard(id, value)`.
- MCP: `update_app_settings`.

### Ask before
Adding a command check, or a `healthcheck:` in a compose file, to an app that serves visitors. Run the command in the app's console first: if it fails there, the site goes offline on the next deploy.
