### What deploys by itself

| Source | Trigger |
| --- | --- |
| GitHub, or a connected GitLab, Bitbucket or Gitea | A push or a new tag. No deploy hook |
| A Git address with no connection, an upload, a Docker image, a pasted Compose file | The deploy hook |

Both are on from the moment the app is created.

### Settings

- `updateAppSettings`: `autoDeploy`, `deployHookEnabled`. `updateAppSource`: `branch`, `triggerType` (`push` or `tag`), `watchPaths`, `submodules`. MCP: `update_app_settings`, `update_app_source` (sets `branch`, keeps the other three). All need `configure_apps` (**Configure apps**).
- `push` deploys pushes to the branch on the **Source** card. `tag` deploys every new tag, whatever its branch.
- A manual deploy ignores the trigger and the watch paths.
- Two apps can follow one repository, on two branches or two sets of watch paths.

### Watch paths

- One pattern per line: `*`, `**`, `?`. A plain folder name covers everything in it. Paths start from the repository's root, not from **Root directory**.
- A push deploys if it changed at least one matching file. Empty means any change.
- A force push, a new branch and a tag always deploy, because there is no list of changed files to compare. So does a push whose files the Git host does not list.

### Deploy hook

```bash
curl -X POST -H "Authorization: Bearer deplo_<token>" \
  https://deplo.example.com/api/apps/prj_3f9a1c2b7d4e8a06/deploy-hook/q9Vx2LkP0aZ7mT4wR8sYbN1cE6dH3fJu
```

- The answer is `{ deploymentId, appId, status, url }`. It comes before the deploy ends: read the result with the `deployment` query or `get_deployment`.
- The token needs `deploy_apps` (**Deploy apps**) in the app's team. The **Deploy hook & CI** template has `view`, `deploy_apps` and `view_logs`.

| Status | Meaning |
| --- | --- |
| `401` | No token, or a wrong or expired one |
| `403` | The hook is off, or the token lacks `deploy_apps` |
| `404` | The address was rotated, the app does not exist, or the token belongs to another team |
| `405` | Not a `POST` |

- `revealAppDeployHook` returns the address and `rotateAppDeployHook` replaces it; the old one stops at once. Ask before you rotate: every pipeline that calls it must change.
- An agent with a token does not need the hook: `deploy_app` or the `redeploy` mutation do the same, for every source.

### When a push does nothing

1. **Deploy on push** is off, or the trigger is `tag`.
2. The push went to another branch, or changed no watched path.
3. The webhook is missing: `Deplo could not add the push webhook` on the **Source** card, with the access the token lacks. Fix the token, then turn `autoDeploy` off and on. A webhook added by hand gets a `401`: it lacks the connection's secret.
4. The GitHub App no longer sees the repository, or its connection was removed.
5. The app was rolled back: this does **not** stop automatic deploys.
