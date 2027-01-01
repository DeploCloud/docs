### Sources

- `DeploySource` in the API: `GITHUB`, `GIT`, `DOCKER_IMAGE`, `COMPOSE`, `UPLOAD`. An App Store app is a `COMPOSE` app.
- Deplo builds `GITHUB`, `GIT` and `UPLOAD` apps, and Compose services that have a local `build:`. It never builds a `DOCKER_IMAGE` app.
- Rollback exists for apps Deplo builds from a repository or an upload, not for `DOCKER_IMAGE` and not for a pasted Compose file.

### Create and deploy without the panel

| What | GraphQL | MCP tool | Permission |
| --- | --- | --- | --- |
| Create an app | `createApp` | `create_app` | `create_apps` (**Create apps**) |
| Create from the App Store | `createAppFromStore` | `create_app_from_store` | `create_apps` |
| Deploy, or deploy again | `redeploy` | `deploy_app` | `deploy_apps` (**Deploy apps**) |
| Rebuild with no cached layer | `rebuildApp` | `rebuild_app` | `deploy_apps` |
| Stop a build or a queued deploy | `cancelDeployment`, `cancelAllDeployments` | `cancel_deployments` | `deploy_apps` |
| Read a deploy and its log | `deployment` | `get_deployment` | `view` |

- `createApp` deploys at once unless `deploy: false`. The MCP tool `create_app` never deploys: call `deploy_app` after it. `createAppFromStore` deploys only with `deploy: true`.
- `autoDomain: ""` in `createApp` creates the app with no address.
- A deploy is asynchronous: poll it until the status is `ready`, `error` or `canceled`.

### States

- Deployment: `queued`, `building`, `ready`, `error`, `canceled`.
- App: `active`, `building`, `error`, `queued`, `idle`, `starting`, `stopping`, `restoring`.
- `startedAt` is null while a deploy is queued.

### Queue

- One queue per server, or per build server when the app builds elsewhere. **Deploys at once** on the server sets how many run together: 1 by default, 1 to 50.
- A new deploy of an app cancels the older ones of that app still in the queue.

### Phases and time limits

- Phases in the log: Initialize, then Clone, Extract or Pull, then Prepare (only with Railpack) and Build, then Deploy. With Compose, everything after the code is fetched shows as Deploy.
- A build stops after 45 minutes.
- After the start, Deplo waits 60 seconds for the app to be ready, 90 for a Compose app. With a domain the app must answer on its port; without one it must only stay up.

### Downtime on a redeploy

- The old version keeps serving until the new one answers. If the new one never does, the deploy ends in `error` and the old version stays online.
- This does not hold, and the app restarts with a short outage, when the app publishes ports on the server, when the server's Docker is older than 25, or for most Compose apps.

### Changes that wait for a deploy

Saving a setting never deploys. Variables, source, build settings, resources and storage apply with the next deploy, and the app page says **Changes not deployed yet**.

### Errors before the deploy

- **No server connected**: the team has no server. Only an instance admin adds one.
- **You can't create apps**: the role lacks **Create apps**.
