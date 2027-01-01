### Two kinds of Compose app

| | Pasted file | File in a repository |
| --- | --- | --- |
| Source | `COMPOSE` | `GITHUB` or `GIT`, build method `compose` |
| Where it is edited | In Deplo | In the repository, read on every deploy |
| `ports:` | Opened, with **Publish ports** | Ignored |
| `traefik.*` labels | Need **Configure Traefik** | Removed |
| Host-level keys | Need **Bind server folders** | Refused |
| Deploy on push | No, only the deploy hook | Yes |
| Rollback | No | Yes, it builds the older commit again |

### Create and change

- MCP `create_app` with `source: COMPOSE` and `compose: "<yaml>"`, then `deploy_app`. Later `update_app_compose` replaces the whole file: read it first with `get_app`.
- `render_compose` (GraphQL `renderComposeStack`) returns the file Deplo runs, with its own additions.
- `createApp` also takes `composeService` and `composePort` for the main address, and `extraDomains` for the other services.

### Which file is read from a repository

- `compose.yaml`, `compose.yml`, `docker-compose.yaml`, `docker-compose.yml`, in this order, in the root directory. Another path goes in **Compose file** on the **Compose** tab, `composeFile` in the API.
- On **Automatic** the file is used only if a service has a local `build:` and nothing in it is refused. If not, Railpack builds the repository. Set the build method to `compose`.

### What needs a permission

- **Bind server folders**: an absolute host path, `../`, an `external` volume, `privileged`, `cap_add`, `devices`, `network_mode`, `pid` and other keys that reach the server. `./data` is a folder of the app and needs nothing.
- These are instance permissions, given in **Settings -> Users** by an instance admin. Do not work around a refusal: ask for the permission, or change the file.

### Always refused or removed

- Refused: `include:`, `extends:` from another file, `label_file:`, and service names Deplo uses itself, with `is a name Deplo's own infrastructure answers to`. The file can be 256 KiB at most.
- Removed: `container_name:` and the top-level `version:`.
- Two apps in one Environment cannot use the same service name. `composeNameClashes` lists them; `renameClashes: true` on `createApp` renames and fixes the references. On a later save the clash is an error: rename the service.

### Addresses and ports

- The main service is one that declares a port and that no other service depends on. A database is picked only when there is nothing else. If no service declares a port, the app gets no address: add a domain and set **Service** and **Application port**.
- `expose:` is not needed for a domain.
- A service with `network_mode:` cannot have a domain.

### Deploys

- Every deploy pulls every image again, then starts the services in place, with a short outage. Every image must therefore be in a registry Deplo can reach, unless its service has a `build:`.
- `deploy.replicas` goes up to 10, and is refused for a service that keeps data on the server or publishes a port.
- **Extra compose flags** go to `docker compose up` only: 24 words at most, from a fixed list. `-p`, `-f`, `--env-file` and `--project-directory` are refused. `--pull missing` does not skip the pull.
- Failures read `docker compose pull failed`, `docker compose build failed` or `docker compose up failed`, with the reason in the lines above.

### Data

Renaming a named volume in the file starts the service on an empty one. Ask before you do it, and take a [backup](/guides/data/backups-and-restore) first.
