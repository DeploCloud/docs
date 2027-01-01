### How to find the cause

1. Read the log of the last deployment: `get_deployment`, or the `deployment` query. The reason is in the last lines. A hint from Deplo is one sentence that names the setting to change.
2. If the deploy is `ready` but the app does not answer, read what the app prints: the `logs` tool, or the app's **Logs**.
3. Change the setting with `update_app_settings`, then `deploy_app`. Saving alone changes nothing online.

### After the start

| String | Meaning |
| --- | --- |
| `was stopped: out of memory` | The app went past its **Memory limit**: raise it in [Resources](/guides/configure/resources-and-replicas) |
| `keeps restarting` | It starts and exits again and again. The app's last lines follow |
| `stopped right after it started (exit code 1)` | It exited at once: a crash, or a command that ends by design |
| `listens only on 127.0.0.1:3000 inside its container` | Bind to `0.0.0.0`. Many frameworks read `HOST` or a `--host` flag |
| `is running but never listened on port 3000 (PORT=3000)` | No web server on any port. An app that serves no pages must have no domain |
| `The start command runs a program that is not in the image` | Fix `startCommand`, or install the program |
| `health check fails` | Check the path and port of the [health check](/guides/configure/health-checks) |

If one of these fails a redeploy, the version before usually stays online.

### While the app runs

| String | Meaning |
| --- | --- |
| `Deplo stopped this app after 10 restarts` | It crashed 10 times in half an hour. Fix the cause, then start it |
| `This app is running but failing its health check` | The check, not the app, may be wrong. An HTTP check needs no `curl` in the image; a **Command** check runs inside it |
| `web is missing from the server` | One Compose service was never created or was removed. Deploy again |
| `No logs yet` | The app printed nothing. Apps that write to a file show nothing here |

### Names and networks

- An app reaches another app or a database by name only in the same Environment and on the same server. The deploy log warns with `DATABASE_URL points at ...`, for another Environment or `ANOTHER SERVER`. After a move, **Activity** says the app will fail with `cannot resolve host`.
- To connect across servers use a [published port](/guides/networking/published-ports), or move one of them.

### Variables

- A changed variable needs a deploy. A shared variable must be linked to the app first.
- Variables with `NEXT_PUBLIC_` or `VITE_` are written into the files during the build: change them, then deploy.
- In a `Dockerfile`, a build variable needs an `ARG` line.

### Permission errors on a deploy

`no longer has permission`: the person who saved a setting that reaches the server has lost that permission. Somebody who has it must save the file again. Do not remove the setting without asking.

### Stuck deploys

- `queued`: others run on that server. Raise **Deploys at once** in [Server settings](/operations/servers/settings), or cancel the ones that are not needed.
- **Waiting for GitHub**: GitHub is limiting requests. The deploy starts alone.
- A build that runs past 45 minutes is stopped.
- No space left on the server: see [Docker cleanup](/operations/servers/cleanup).
- Nothing else helps: `rebuild_app` builds with no cached layer and replaces the app. Data, domains and variables stay.
