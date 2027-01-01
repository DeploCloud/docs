### Without the panel
| Step | MCP | GraphQL | Permission |
| --- | --- | --- | --- |
| Find the repository | `list_git_sources`, `list_repos` | | `view` |
| Create | `create_app` | `createApp(input)` | **Create apps** (`create_apps`) |
| Variables | `import_env`, `set_env_var` | `setAppEnv` | **Manage environment variables** (`manage_env`) |
| Deploy | `deploy_app` | `redeploy` | **Deploy apps** (`deploy_apps`) |
| Follow it | `get_deployment` | `deployment` | `view`, and **View logs** (`view_logs`) for the log |

- `create_app` never deploys. `createApp` in GraphQL deploys unless `deploy: false`. Set the variables in between, so the first deploy has them.
- For a GitHub repository pass `source: "GITHUB"`, `repo: "acme/shop"`, `branch` (default `main`) and the `installationId` from `list_git_sources`.
- With no `serverId`, Deplo picks a server of the team. With no `environmentId` and no `folderId`, the app lands on the Overview.
- Poll the deployment until `ready`, `error` or `canceled`.

### What Deplo decides
- **Build**: a `Dockerfile` in the root folder is used. Otherwise Deplo builds with Railpack.
- **Framework**: detected from the repository, again at every deploy.
- **Port**: **Internal port**, under **Advanced**. Deplo passes it to the app as `PORT`. The app must listen on `0.0.0.0`.
- **Address**: `<slug>-<word>-<IP in hex>.deplo.site`. HTTPS when the server's IP is public, HTTP when it is private. None when Deplo does not know the server's address.
- **Slug**: made from the name at creation. It never changes, even when the app is renamed.
- **Automatic deployments**: on by default for a connected repository. A push to the chosen branch deploys.

### In the wizard
- Steps: source, repository, **Set up the app**. Git sources show **Next**, the others **Deploy**.
- **Create without deploying** is there too.
- **Deploy to** is under **Advanced**: server, folder or environment.

### Errors
| Message | Cause and fix |
| --- | --- |
| `No server available - add a server in Settings → Servers and run its install command first.` | No server serves this team. Only an instance admin can add one |
| `No repositories accessible to this App.` | The GitHub App may read no repository. The user changes that on GitHub |
| `No start command detected` | Set `startCommand`, or add a `start` script |
| `keeps restarting`, `stopped right after it started` | Read the runtime logs with `logs`. Often a missing variable, or a database in another environment |
| `is running but never listened on port 3000` | The app opened no port. Check that **Start command** starts the web server, and that it uses the `PORT` variable |
| `listens only on 127.0.0.1:3000 inside its container` | Make the app listen on `0.0.0.0` |

If the deploy of an app that already worked fails, the old version stays online in most cases: see [Deploy](/guides/deploy).

### Ask before
Which branch goes live, and where a value for a secret variable comes from. Never invent one.
