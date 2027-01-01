### Connections

- Connections belong to one team. Creating, editing or removing one needs `manage_git` (**Manage Git connections**); deploying from an existing one does not.
- Kinds (`GitProviderKind`): `github`, `gitlab`, `bitbucket`, `gitea` (Forgejo included) and `git`, any other server over HTTPS.
- GitHub connects through a GitHub App created in the person's own account or organization. Connect again for each other account. This needs a browser: an agent cannot do it.
- The others take an address, a username and a token: GraphQL `connectGitProvider`, MCP `connect_git_provider`, then `testGitConnection` / `test_git_connection`.
- An instance admin must tick **This git server is on my own network** for a server on a private address.

### Access the token needs

| Host | Access | What stops without it |
| --- | --- | --- |
| GitLab | `read_repository` | Cloning |
| GitLab | `api` | The project list, deploy on push |
| Bitbucket | Repositories: Read | The repository list, cloning |
| Bitbucket | Webhooks: Read and write | Deploy on push |
| Gitea, Forgejo | `read:repository` | The repository list, cloning |
| Gitea, Forgejo | `write:repository` | Deploy on push |

Bitbucket takes a repository, project or workspace access token.

### Create the app

- MCP `create_app`: `source: GITHUB` with `repo: "acme/api"` and `installationId`, or `source: GIT` with `repoUrl` and, for a private repository, `connectionId`. Get the ids from `list_git_sources` and the repositories from `list_repos`. `branch` defaults to `main`. Then call `deploy_app`.
- Only `https://` addresses get a credential. An `ssh` address of a private repository does not clone.
- Changing the source later (`updateAppSource`, `update_app_source`, needs `configure_apps`) keeps domains, variables and volumes. It is refused for an App Store app that Deplo keeps updated.

### Deploy on push

- On for every new app. It works for GitHub and for a connected GitLab, Bitbucket or Gitea. A plain Git address has no webhook: use the [deploy hook](/guides/configure/automatic-deployments).
- Deplo adds the webhook on GitLab, Bitbucket and Gitea itself. If the token may not, the **Source** card warns. Fix the token, then turn `autoDeploy` off and on: Deplo tries again. A webhook added by hand with **Copy webhook URL** does not work: its deliveries lack the connection's secret and get a `401`.
- Pull request previews work with GitHub only.

### A Compose file or a Dockerfile in the repository

- With the build method **Automatic**, Deplo looks in the root directory for a file named `Dockerfile`, then for `compose.yaml`, `compose.yml`, `docker-compose.yaml`, `docker-compose.yml`, then uses Railpack.
- On **Automatic** the Compose file counts only if one of its services has a local `build:` and nothing in it is refused. A file that only runs published images is skipped, and the log says it "builds nothing from this repository". Set `buildMethod: compose` to force it.

### Error strings

| String | Cause |
| --- | --- |
| `The GitHub App linked to this app cannot see acme/api` | The repository is not in the GitHub App's selection |
| `commit 4abcdef is no longer in the repository` | A force push removed it. Deploy another commit |
| `No repositories accessible to this App.` | The GitHub App was installed on no repository |
| `This connection stopped working` | The token expired or was revoked |

### Before you remove a connection

Apps that deploy through it stop deploying on push, and private clones fail. Ask first, and list the apps that use it.
