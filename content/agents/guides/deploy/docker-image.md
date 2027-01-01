### Create and change

- MCP `create_app` with `source: DOCKER_IMAGE` and `dockerImage: "ghcr.io/acme/api:v2.3.1"`, then `deploy_app`. Needs `create_apps` and `deploy_apps`.
- Change the image with `update_app_source` or `updateAppSource` (`configure_apps`), then deploy.
- There is no rollback for an image app: set the older tag and deploy again.

### Pulls

- The image is pulled on every deploy, also when the tag did not change. `latest` therefore changes only when somebody deploys.
- Nothing watches the registry. A push of a new image does not deploy: call the [deploy hook](/guides/configure/automatic-deployments#deploy-from-ci-with-a-deploy-hook) from the pipeline that builds it.

### Port

- On creation Deplo reads the port from a public image that declares exactly one. A private image, or one that declares none or several, starts with `3000`.
- During a deploy, if the app listens on another port, Deplo moves the address to it and saves it.
- In the wizard the field is **Advanced -> Internal port**. Later it is the domain's **Application port**, which applies without a deploy.

### Registries

- `addRegistry` and `deleteRegistry`, MCP `add_registry`, need `manage_registries` (**Manage container registries**). A registry belongs to one team.
- `RegistryType` and the host each one fills in:

| Type | Host |
| --- | --- |
| `dockerhub` | `docker.io` |
| `ghcr` | `ghcr.io` |
| `gitlab` | `registry.gitlab.com` |
| `generic` | None: the host is required |

- For a self-hosted GitLab, type its registry host.
- Deplo tries the login when it is saved and refuses a wrong one with `rejected this username and token`. The password is never returned afterwards.
- The same login serves image apps, Compose services and the base images of a `Dockerfile`.
- Removing a registry does not stop running apps, but the next deploy of a private image fails.

### Error strings

- `docker pull failed (exit 1)`: the lines above it are the registry's own answer. `unauthorized`, `denied` or `pull access denied` mean a missing or wrong login, or an image that does not exist.
- `listens only on 127.0.0.1`: the program inside must listen on `0.0.0.0`.
