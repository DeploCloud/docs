### Permissions
- Limits: **Configure apps** (`configure_apps`) or **Configure databases** (`configure_databases`). Live usage and the suggested size need **View monitoring** (`view_metrics`).

### Sizes
| Size | Memory | CPU |
| --- | --- | --- |
| No limit | none | none (default) |
| Nano | 256 MB | 0.25 |
| Micro | 512 MB | 0.5 |
| Small | 1 GB | 1 |
| Medium | 2 GB | 2 |
| Large | 4 GB | 4 |

A size bigger than the server is disabled. The suggested size is 1.5 times the peak of the last 15 minutes. Limits apply on the next deploy, for a database on its next **Redeploy**.

### Advanced limits
| Field | API field | Rule |
| --- | --- | --- |
| Memory reservation | `memoryReservationMb` | Memory kept free under pressure. At most the memory limit |
| Swap limit | `swapMb` | Memory plus swap. Needs a memory limit and is at least that |
| CPU shares | `cpuShares` | Weight when the server is busy. Default 1024 |
| CPU pinning | `cpuset` | Cores, like `0-3` |
| Process limit | `pidsLimit` | Processes and threads |
| Open files | `nofile` | Open file descriptors |
| User processes | `nproc` | Processes per user |
| Shared memory | `shmSizeMb` | `/dev/shm`. Default 64 MB |
| Disk quota | `storageGb` | The container's own files, not its storage. Needs XFS with project quotas on the server, or the deploy is rejected |
| OOM priority | `oomScoreAdj` | -1000 to 1000, higher is killed first. Negative needs the **Bind server folders** grant |

`memoryMb` and `cpuMilli` (1000 is one core) are the two main limits.

### Behaviour
- Over its memory limit the app is killed and restarted, often with nothing in its logs. Deplo sends the alert **App ran out of memory**.
- On a Compose app each limit goes on every service. A limit the compose file sets for a service wins.
- MySQL and MariaDB under 512 MB can restart in a loop.

### Replicas
- 1 to 10, all on the app's own server, from the next deploy. A deploy briefly needs twice the memory. There is no autoscaling.
- Refused with a Volume, a Bind or a published port: `An app that keeps data on its own disk runs one copy. Keep the data in a database to run more.` A File is allowed.
- A Compose app has no **Replicas** field: use `deploy.replicas` or `scale` in the file.
- **Keep each visitor on the same replica** uses a cookie, shows with two replicas or more, and applies from the next deploy. Use it only for an app that keeps sessions in its own memory.

### API and MCP
- GraphQL: `updateAppResources(id, limits)`, `updateDatabaseResources(id, limits)`, `updateAppSettings(id, input)` with `replicas` and `stickySessions`.
- MCP: `update_app_settings`.
