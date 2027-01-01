### How to read metrics

| Need | MCP | GraphQL |
| --- | --- | --- |
| Now, one app, database or server | `metrics` (`kind`, `id`) | `appMetrics`, `databaseMetrics`, `serverMetrics` |
| The last minutes | `metrics_history` | `appMetricsHistory`, `databaseMetricsHistory`, `serverMetricsHistory` |
| Every server at once | `fleet_metrics` | `fleetMetrics`, `serverWorkloads` |

Permission: **View monitoring** (`view_metrics`). The team-wide page also needs a role that reaches the whole team. On a Deplo that sells hosting, only instance admins see it.

### Limits

- Charts show the last 1, 5 or 15 minutes, and about 16 minutes of samples are kept. There is no longer history: "what happened last night" cannot be answered from here. Use alerts, [Activity](/guides/team/activity) and the app's log instead.
- A gap in a chart means no sample arrived for more than 22.5 seconds. It never means zero.

### How to read the numbers

- CPU and memory of an app are a share of its limit when it has one, else of the whole server.
- A server's used memory is total minus available, so it can differ from `htop`, which counts the cache in another way.
- On a server, **Disk** is space used. On an app or a database, **Disk** is bytes read and written per second.
- An app with several services also lists each one, busiest first, with a word when it is not simply up: starting, restarting, unhealthy, crashed, stopped.
- Moves between servers are marked on the chart (`appMetricsMarkers`).

### When a server needs attention

Offline, or CPU, memory or disk at 90% or more.

| Status | What to do |
| --- | --- |
| is offline | The machine is off or lost its connection. It comes back on its own |
| is almost out of disk | Open the server, pick **Disk**, click **Clean up** (instance admin) |
| is low on memory | Find the app on **Memory**, then give it a limit, move it, or add memory |
| is very busy | A build keeps it busy for a minute. If it lasts, limit or move the busiest app |

### Turning the history off

`setSaveMetrics(enabled)` is one switch for the whole instance. It needs **Change monitoring settings** (`manage_monitoring`) and an instance admin: the permission alone does nothing. Ask before using it, because every team loses its charts.

### Before raising a limit

A new limit is saved as a pending change and takes effect at the app's next deploy. Read the current one with `get_app` first, and check that the server has the memory: see [Resources and replicas](/guides/configure/resources-and-replicas).
