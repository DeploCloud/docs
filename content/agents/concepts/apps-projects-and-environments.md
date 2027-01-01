### Model
- Team -> Folders and Projects -> apps. An app is in one place: the top level, one Folder, or one Environment of a Project.
- A Folder can hold folders. Projects sit at the top level and do not nest.
- A Project has 1 to 10 Environments. New ones: **Production** (default), **Preview**, **Development**. An environment name has 40 characters at most.
- An app belongs to one Environment. Staging and production are two apps, each with its own source, branch, variables, domains and data.
- `gitBranch` of an Environment is stored and returned by the API, but no deploy uses it. Set the branch on each app.
- An Environment can have its own shared variables.
- The **Preview** environment is not where pull request previews run. Those belong to their app.

### Names on the network
- Every Environment has one private network per server. Everything outside projects shares one per team and server. Every pull request preview has its own.
- So an app reaches another by name only in the same Environment, or both outside projects, and on the same server. Folders do not matter.
- The name is the app's slug, a database's name, or a Compose service's name.
- Two services with the same name cannot share a network. `createApp` refuses the second, or renames it with `renameClashes: true`.
- To connect two that are apart: move one, or use its public domain. A database can also be reached with **Expose publicly**.
- A move puts the app on the new network right away. A database that only this app uses moves with it; the activity log names what it can no longer reach.

| Error in the app | Likely cause |
| --- | --- |
| `could not translate host name`, `getaddrinfo ENOTFOUND` | Different environment or server, or a wrong name |
| `connection refused` | The name is right. The port is wrong, or the other app is stopped |

### API and MCP
| What | MCP | Permission |
| --- | --- | --- |
| Read | `list_projects`, `get_project`, `list_environments`, `list_folders`, `list_folder_access` | `view` |
| Folder | `create_folder`, `update_folder`, `delete_folder` | `create_folders`, `organize_folders`, `delete_folders` |
| Share a folder | `set_folder_access` | `organize_folders`, and the folder must be the caller's. An instance admin or **Manage team settings** can share any |
| Project | `create_project`, `update_project`, `delete_project` | `create_projects`, `organize_projects`, `delete_projects` |
| Environment | `create_environment`, `update_environment`, `delete_environment` | **Manage environments** (`manage_environments`) |
| Move apps | `move_app`, `move_apps_to_folder` | **Move & reorder apps** (`move_apps`) |

### Messages
| Message | Cause |
| --- | --- |
| `A project can have at most 10 environments.` | Delete one, or use a second project |
| `Can't delete the default environment - pick another default first.` | Make another one the default. The last one always stays |
| `Only the folder owner can share this folder` | The owner is who created it |

### Ask before
- Deleting a folder or a project: its apps go back to the top level, or to the folder that held the deleted one. With `deleteApps: true` they are destroyed with their data. Never set it on your own.
- Deleting an environment: its shared variables are deleted. Its apps and databases move to the project's default environment.
- Moving an app that shares a database with other apps: the connection breaks at once.
