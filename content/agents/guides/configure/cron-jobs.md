### Permissions
**Manage cron jobs** (`manage_crons`). On a database also **Open a database console** (`open_database_console`), for the switch, the tab and every job.

### How a command runs
- Inside the running container, with its variables, as the image's user unless **User** is set. **Working directory** empty means the image's own.
- Through `sh -c` or `bash -c`, not a login shell, so `PATH` can be shorter than in a console. Pipes and `&&` work, nothing interactive does.
- On a Compose app with several services, **Service** picks the container.
- The job follows the app across deploys. Turning the switch off keeps the jobs and their history and runs none.

### Fields and limits
| Field | Default | Limit |
| --- | --- | --- |
| Name | - | 80 characters, unique per app or database |
| Command | - | 8000 characters |
| Schedule | `0 3 * * *` | Five fields, or `@hourly`, `@daily`, `@weekly`, `@monthly`, `@yearly`. In the panel a list of presets, the cron expression is its last option |
| Timezone | the browser's | Any IANA zone, like `Europe/Rome` |
| Shell | `sh` | `sh` or `bash`. A missing shell fails the run |
| If it is still running | Skip this run | or Run it anyway |
| Timeout | 60 minutes | 24 hours, per attempt |
| Attempts | 1 | 4, a minute apart. Attempts times timeout at most 24 hours |
| Runs kept | 50 | 10 to 500 |
| Variables | none | Only for this job, write-only |

At most 20 jobs per app or database. The output kept is the last 16 KB of the last attempt.

### Run states
| State | Meaning |
| --- | --- |
| Running, Retrying | In progress, or between two attempts |
| Succeeded | Exit code 0 |
| Failed | Another exit code, a server that could not be reached, or a run somebody stopped (`The job was stopped.`) |
| Timed out | Stopped at the timeout |
| Skipped | Never started: the container was stopped, or the last run was still going |
| Unknown | The result was lost. The command may have finished |
| Lost: its server stopped | The server stopped during the run. Deplo never repeats it |

### Messages
- `This container has no shell, so it cannot run a cron job.`
- `This container has no bash. Switch the job to sh.`
- `At most 20 cron jobs per app or database.`

### Alerts, API and MCP
- Alerts: **Cron job failed**, **Cron job finished**, **Cron job lost with its server**.
- GraphQL: `setCronEnabled`, `createCronJob`, `updateCronJob`, `deleteCronJob`, `runCronJobNow`, `cancelCronRun`.
- MCP: `set_cron_enabled`, `list_cron_jobs`, `create_cron_job`, `update_cron_job`, `delete_cron_job`, `run_cron_job_now`, `list_cron_runs`, `cancel_cron_run`.

### Ask before
Running again a job that ended as Unknown or Lost, when the command is not safe to repeat.
