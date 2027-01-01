### Permissions
- **Configure apps** (`configure_apps`). A Bind also needs **Bind server folders**, a per-user grant an instance admin gives in **Settings -> Users**.

### Kinds
| Kind | Source | Notes |
| --- | --- | --- |
| Volume | A name: lowercase letters, digits, `-` and `_`, starting with a letter or digit, up to 40 characters | Created and kept by Deplo |
| File | A relative path in the app's Files, like `config.toml` | Up to 1 MiB. The app sees new contents on its next deploy |
| Bind | An absolute path on the server, like `/srv/media` | Not managed by Deplo, never in a backup, never moved |

### Path inside the app
- It starts with `/`, with no spaces, `:`, `$` or `..`, and is unique per service.
- On an app Deplo builds, a Volume with an empty path is mounted at `/app/<name>`, or `/app/<root directory>/<name>` when a root directory is set. Image and Compose apps need the full path.
- Refused mount points: `/proc`, `/sys`, `/dev`, `/etc`, `/usr`, `/bin`, `/sbin`, `/lib`, `/lib64`, `/var/run`. A Volume cannot be inside them either; a File or a Bind can, like `/etc/nginx/nginx.conf`.
- **Which service uses this data?** shows on a Compose app with more than one service.
- **Let the app read but not change it (ro)** makes the mount read-only.

### Rows the user did not add
- **From docker-compose.yml**: mounts of the compose file, changed only in the file. On an App Store app the group reads **Comes with the app**.
- **Declared by the image** and **Unnamed in the compose file**: a folder declared with `VOLUME`, or a volume with no name. Deplo gives it a name so its data survives a deploy.

### What is kept and what is erased
- A change applies on the next production deploy. Removing a row only stops mounting it: the data stays on the server.
- Deleting the app erases its Volumes, Files and backups, and destroys its previews. Binds stay, and so does a compose volume that is `external` or has its own `name:`.
- An app backup holds Volumes, Files and `./` folders of the compose file.
- A Volume or a Bind limits the app to one replica, and makes the app stop during a move to another server.

### Permission denied in a Volume
An empty Volume takes the owner of the folder that exists at that path in the image. Create the folder in the image and give it to the user the container runs as. Files already in the Volume keep their owner.

### API and MCP
- GraphQL: `setAppVolumes(id, volumes)` replaces the whole list, so read the current one first. `VolumeInput`: `id`, `type`, `name`, `mountPath`, `projectPath`, `hostPath`, `readOnly`, `propagation`, `service`. Also `writeAppFile` and `appStorageFile`.
- MCP: `set_app_volumes`, `read_app_file`, `write_app_file`.

### Ask before
Changing the path of a Volume that holds data (the app stops seeing it), and deleting the app.
