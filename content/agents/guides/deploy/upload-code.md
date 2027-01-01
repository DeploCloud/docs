### The archive

- `.zip`, `.tar.gz`, `.tgz` or `.tar`, 512 MiB at most.
- If everything is inside one top-level folder, Deplo steps into it. `package.json`, `Dockerfile` or the equivalent must then be at the top.
- Deplo builds it as it builds a repository: see [Build settings](/guides/configure/build-settings).
- A new archive replaces the one before. Uploading does not deploy by itself.

### Uploading from a script or an agent

- The upload takes a signed-in panel session, not an API token, and MCP has no tool for it. To deploy from a script, put the code in a repository, or push an image and use the [deploy hook](/guides/configure/automatic-deployments#deploy-from-ci-with-a-deploy-hook).
- The person uploading needs `configure_apps` (**Configure apps**), and `deploy_apps` (**Deploy apps**) to deploy it.

### Root directory

For a subfolder like `apps/web`, set **Root directory** in the wizard, under **Advanced**. After the app exists the panel has no field for it: use `updateAppBuild` with `rootDir`, or zip only that folder.

### Rollback

- Only to the builds still on the server: the live one plus **Rollbacks kept**, 1 by default. There is no commit to build again.
- Past that, upload the older archive again.

### Error strings

| String | Cause |
| --- | --- |
| `Archive too large` | Leave out `node_modules`, `.git` and build output |
| `App created, but the upload failed` | The app exists with no code. Upload again on the **Source** card, do not create a second app |
| `Upload an archive above before deploying` | The app has no archive yet |

An upload is also refused while another upload or a deploy of the same app runs.
