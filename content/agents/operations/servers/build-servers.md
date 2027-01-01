### Setting it

- On the app: `buildServerId` and `buildFallback`, in `updateAppSettings` or the MCP tool `update_app_settings`.
- `buildServerId` null is Automatic. The id of the app's own server means it always builds where it runs. Any other id pins that server.
- `buildFallback` is on by default.
- Choices: `buildServerChoices`, or `list_build_servers`.
- It takes effect on the next deploy.

### Who builds

1. A pinned server, or with Automatic the least busy server of type Build that is online.
2. If it can't, and the fallback is on: a server with **Build for other servers** on. Deplo's own machine has it on from the start.
3. Then the app's own server.

With Automatic and no Build server, the app builds where it runs.

A builder must be online, have the same processor architecture as the app's server, and not be of type Backups. An unknown architecture counts as different.

### Which apps

Apps built from Git or an upload, a Git app with its own compose file included. A ready Docker image, or a compose file pasted in Deplo, has no **Build on**.

### Build log lines

| Line | Meaning |
| --- | --- |
| `Building on X, then releasing on Y` | Normal |
| `No build server in this fleet can take this build right now.` | Automatic found none online |
| `The build server chosen for this app is unavailable.` | The pinned one is offline, or this team can't use it |
| `... has a different CPU architecture than Y` | Pin another one |
| `This app is set not to build anywhere else, so the running version was not touched.` | The fallback is off: the deploy fails, the site stays up |

### Queue

A deploy waits in the queue of the server that builds it. Raise **Deploys at once** there, not on the app's server.
