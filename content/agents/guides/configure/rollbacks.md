### Which deployments can come back

- Production deployments that ended `ready`, are not the live one and were built by Deplo. `Deployment.canRollback` says it for each one, and `rollbackRebuilds` says if it must be built again.
- After a failed deploy, the **Rollback** button offers the last one that worked.
- None for a Docker image app and a pasted Compose app. A Compose app that comes from a repository can roll back.

### Run it

GraphQL `rollbackDeployment(deploymentId)`, MCP `rollback_deployment`. Needs `rollback_apps` (**Roll back apps**). A rollback is a new deployment, with its own log.

### At once, or built again

- **At once**: the newest builds still on the server, as many as the live one plus **Rollbacks kept**.
- **Built again**: older ones from a repository, from their commit, with the build settings of today. It takes minutes, and it fails if the commit is gone from the repository.
- **Never**: an older upload, with `This deployment's image is no longer kept on the server`, and builds left on another server after the app moved, unless there is a commit to build.

### Rollbacks kept

- `rollbackKeep` in `updateAppSettings`: 0 to 20, 1 by default, needs `configure_apps` (**Configure apps**). With 0 every rollback builds again.
- While the server's disk is almost full, only 1 is kept, whatever the setting.
- The list of deployments itself is also limited: 100 for each app by default. An instance admin can set 10 to 1000. The last successful ones stay.

### What does not go back

- Variables, domains, storage, resource limits and build settings stay as they are now.
- Data stays too. If the bad version changed the database structure, the older code may not work with it: check before you roll back, and ask whether to restore a [backup](/guides/data/backups-and-restore), which loses what was written since.
- **Deploy on push** stays on, and the next push replaces the version you went back to.

### Error strings

`errors` come back from the mutation when the deployment is a preview, did not end `ready`, is already running, has the same commit as the live one, or has no image left. Pick one with `canRollback: true` instead of trying again.
