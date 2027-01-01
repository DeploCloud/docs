### Create

- MCP: `list_store_apps` for the slugs, the variants and the inputs each one asks for, then `create_app_from_store`. GraphQL: `storeApps`, `createAppFromStore`. Needs `create_apps` (**Create apps**).
- `inputs` must hold a value for every required input, or the call is refused. `variantSlug` defaults to `default`.
- The app stays idle unless `deploy: true`, which also needs `deploy_apps`. `create_app_from_template` is the old name of the same tool.
- Passwords and keys the app needs are generated and saved as variables of the app.
- Ask the person for the domain and the admin email before the first deploy: some software keeps the first ones it gets.
- The result is a Compose app: see [Deploy a Compose file](/guides/deploy/compose).
- **New -> Compose file from a link**, in the App Store, opens the wizard with a file from any `https://` address. It is not from the App Store and Deplo does not update it.

### Updates

- Only some apps are kept updated. They have a **Settings -> Updates** page, and the wizard says so.
- A new version installs 3 days after its release. A security update skips the 3 days. Both install at night, one app at a time.
- Each update stops the app, copies its data, then starts the new version. If that fails, the old version comes back with its data, and Deplo does not try that version again alone.
- Turn it off with `updateAppSettings` and `storeAutoUpdate: false` (`configure_apps`).

| Action | GraphQL | Permission |
| --- | --- | --- |
| **Update now** | `updateStoreApp` | `deploy_apps` (**Deploy apps**) |
| **Go back** | `goBackStoreApp` | `restore_backups` (**Restore backups**) |
| **Customize** | `customizeStoreApp` | `configure_apps` (**Configure apps**) |
| **Turn on**, next to **Let Deplo keep it updated** | `manageStoreApp` | `configure_apps` |

An update waits for **Update now** when:

- the new version changes something the person must accept: read the message it shows
- the app uses a Deplo database or a writable folder of the server, which the copy does not cover. Back it up first
- the app is stopped, or automatic updates are off
- `The next version needs a newer Deplo`: update Deplo first

### Go back

- Possible for 7 days, or until the next update.
- Everything written since the update is lost. Data in a Deplo database or in a server folder is not put back. Ask before you run it.
- The version left behind is skipped from then on only if it changes no data and needs no decision. If not, it waits for **Update now**.

### Customize

- Until it is customized, the Compose file of an updated app cannot be edited, and its source cannot change.
- After it, updates stop, security ones included, and **Go back** is gone.
- To return, the file must be identical to a released version. Then **Settings -> Advanced** offers **Let Deplo keep it updated**.

### When an update got stuck

`The data from before the last update isn't back yet. Choose Go back first.` refuses every other change to the app. The copy is safe: run **Go back**.
