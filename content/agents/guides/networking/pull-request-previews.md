### Tools

| Do | MCP tool | GraphQL |
| --- | --- | --- |
| Turn on, change settings | `set_app_preview_settings` | `setAppPreviewSettings(id, input)` |
| List open pull requests | `list_open_pull_requests` | `openPullRequests(appId)` |
| Build one by hand | `deploy_pull_request` | `deployPullRequest(appId, prNumber, headSha)` |
| List previews | `list_previews` | `appPreviews(appId)` |
| Rebuild | `redeploy_preview` | `redeployPreview(id)` |
| Approve a fork | `approve_preview` | `approvePreview(id, headSha)` |
| Delete | `destroy_preview` | `destroyPreview(id)` |
| Preview-only variables | `list_preview_env`, `set_preview_env_var` | `previewEnvVars`, `setPreviewEnvVar`, `deletePreviewEnvVar` |

- They need `manage_previews` (**Manage pull request previews**). The variables need `manage_env` (**Manage environment variables**).
- `list_previews` returns `unavailable`, the reason previews cannot work for this app.

### When a preview is built

- On a pull request that is opened, reopened, marked ready for review, given a required label, moved to the app's branch, or gets a new commit.
- Turning previews on does not build the pull requests that are already open: call `deploy_pull_request` for each.
- `deploy_pull_request` also builds a draft.
- A preview is deleted when the pull request closes, moves to another branch, or loses its last required label.

### Settings

| Field | Default | Notes |
| --- | --- | --- |
| `enabled` | `false` | `false` deletes every live preview with its data: ask first |
| `baseDomain` | none | `preview.example.com`, with a DNS record for `*.preview.example.com` |
| `https` | `false` | Needs `baseDomain`. In the instance's App addresses domain HTTPS is always on |
| `autoDeploy` | `true` | Off: new commits wait for a redeploy |
| `maxActive` | 3 | 1 to 50 |
| `ttlDays` | 3 | 1 to 365 days without activity |
| `port` | the app's | |
| `requiredLabels` | none | Up to 20 |
| `buildDrafts` | `false` | |
| `comment` | `true` | The GitHub App needs write access to pull requests |
| `forkPolicy` | `approve` | `deny`, `approve` or `allow` |
| `serverId` | the app's server | |

### Addresses

- With `baseDomain`: `blog-pr-42.preview.example.com`.
- Without: a `deplo.site` address over plain HTTP, or a name in the instance's App addresses domain over HTTPS.
- The address stays the same across rebuilds.

### Variables

- A preview gets the app's variables, shared ones included. A preview-only variable wins over both.
- Deplo adds `DEPLO_PREVIEW=1`, `DEPLO_PREVIEW_URL`, `DEPLO_PREVIEW_HOST`, `DEPLO_PR_NUMBER`, `DEPLO_GIT_BRANCH` and `DEPLO_ENVIRONMENT=preview`.
- A preview has its own volumes, but a `DATABASE_URL` typed in the app is the production database. The variable of a connected database is not passed to previews. Before turning previews on, ask which database they use and set a preview-only `DATABASE_URL`.

### Forks

- Under `approve`, nothing runs until someone approves that commit. A new commit needs a new approval.
- Always pass the `headSha` that was read. Without it the newest commit is approved.
- Never approve on your own: the code runs on the person's server. Show what changed and wait for a yes.
- A fork's preview gets only the preview-only variables that are not secret, and none of the app's.
- It is refused when the app mounts a server folder, when its compose file asks for elevated access, or when the compose file holds values written in it.

### Limits

- Past `maxActive`, the preview left alone the longest is stopped. A new commit does not bring it back: `redeploy_preview` does.
- Previews never publish ports.
