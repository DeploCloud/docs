### Who can install

- Deplo 1.0 takes uploads only in developer mode: `Extensions can be uploaded only in developer mode. An instance admin turns it on in Settings → Platform.`
- To turn it on: **Settings -> Platform -> General**, set **Update channel** to **Canary**, press **Save** and confirm with **Turn on canary releases**. Then open the About window and click the version ten times. Canary also offers versions that are not marked stable. Ask before you change it on a Deplo in use.
- With developer mode off again, what is installed goes on running. The **Extensions** switch stays on while an extension is installed: `Uninstall every extension first: they need this on.`
- **Settings -> Extensions** shows to instance admins when one is installed or uploads are open, and to people who may change the settings of one.

### Upload and checks

- `POST /api/extensions/packages` takes the `.depx`, then `installExtension(stagedId, settings)` or `updateExtension`. An upload waits one hour: after that, `That upload expired or was already installed.`
- Limits: 5 MB, 15 MB unpacked, 100 files.
- Checks run in this order and stop at the first that fails: size, file paths, checksums, signature, manifest, static files, code.
- Every upload is **Unverified**: there is no marketplace yet.

| Message | Meaning |
| --- | --- |
| `needs Deplo X or later, this is Y` | `compat.deploMin` is above this Deplo |
| `supports Deplo up to X, this is Y` | `compat.deploMax` is below it |
| `X is installed, and Y is not newer` | Only a higher version updates. Uninstall with the data kept to go back |
| `has data from an earlier install that this version would drop or change` | Delete that data under the removed extensions, at the bottom of **Settings -> Extensions**, or use another version |
| `would drop or change data the installed version keeps` | The update is refused: an update can only add data |
| `is made for hosting providers` | Origin cannot be uploaded |

### Permissions

- An extension's own permissions are named `ext.<slug>.<name>`. Those that reach an app or a team are in **Settings -> Roles**, and the default roles may get them at install. Those that reach the instance go person by person, in **Settings -> Users**.
- **Change its settings** (`ext.<slug>.settings.write`) lets a person change its settings, one value for the whole instance, and nothing else.
- An extension never reads the value of a secret variable or a password. One that may read variables sees the names and the values of the plain ones.

### States

| State | Meaning |
| --- | --- |
| Running | Fine |
| Error | The last run failed. The message is on its page |
| Paused | 5 failures in 10 minutes. It tries again after 1 minute, then 5, 30, 2 hours, 6 hours. **Turn back on** does it now |
| Incompatible | This Deplo cannot run it. Code and pages are off, data is kept |

Alerts: **Extension paused** and **Extension log full**. What it did is in **Activity -> Extensions**.

### Uninstall

**Delete the extension's data** is final. With **Keep the extension's data** the same extension finds it again when installed. Kept data can be deleted later at the bottom of the page (`deleteRemovedExtensionData`).

### GraphQL

Queries `extensions`, `removedExtensionData`. Mutations `installExtension`, `updateExtension`, `uninstallExtension`, `resumeExtension`, `setExtensionSettings`, `deleteRemovedExtensionData`. There is no MCP tool made for extensions.

### Writing one

- `deplo-ext` commands: `init <slug> [--no-ui] [--no-worker]`, `build`, `dev [--port 4400]`, `pack`, `check [file.depx] [--deplo <version>]`, `sign <file.depx> --key-file <file>`.
- The slug has 3 to 48 lowercase letters, numbers or dashes. `init` writes `manifest.json`, `src/ui.ts`, `src/worker.ts` and `src/style.css`. `pack` writes `<slug>-<version>.depx`.
- `dev` runs a stand-in for Deplo. Its answers come from `dev.json`, which is never packed.
- Raise `version` for each release. Ask only for the permissions you use: a person reads them before installing.
- An update can add tables, optional or defaulted columns and indexes. It cannot remove or change a column.
- The SDK is 0.x: a new version can change how an extension is written. The full reference is the README of [the SDK](https://github.com/DeploCloud/sdk).
