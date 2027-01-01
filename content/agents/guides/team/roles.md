### Tools

| Task | MCP | GraphQL | Permission |
| --- | --- | --- | --- |
| List roles | `list_roles` | `teamRoles` | **View the team** (`view`) |
| Create, edit, delete | `create_role`, `update_role`, `delete_role` | `createRole`, `updateRole`, `deleteRole` | **Manage roles** (`manage_roles`) |
| Back to default | `reset_role` | `resetRole` | `manage_roles` |
| Who can open a folder | `list_folder_access` | `folderAccess`, `shareableFolderCapabilities` | `view` |
| Share a folder | `set_folder_access` (an empty list removes the person) | `setFolderAccess`, `removeFolderAccess` | The folder's owner, **Manage team settings** (`manage_team`) or an instance admin. A token also needs **Organize folders** (`organize_folders`) |

A role takes `name`, `description`, `capabilities`, `requireTwoFactor` and `scope` (`projectIds`, `environmentIds`, `folderIds`, `appIds`). `clearScope: true` makes it reach the whole team again.

### Default roles

| Role | Permissions |
| --- | --- |
| Owner | All of them. Locked: it cannot be edited |
| Member | View, logs, monitoring and activity. Every **Apps** permission except **Ignore security updates**. Every **App configuration** and **Folders & projects** permission |
| Viewer | View, logs, monitoring and activity |

Nothing on databases, backups, registries, Git, API tokens, AI agents, notifications or the team is in Member. Every id is in [Permissions](/reference/capabilities).

### Who decides when access is set in several places

The first one found wins: a grant on the app, its environment, its folder and the folders above it, its project, then the role. A grant replaces the role in that place. It does not add to it, so a share can also give less than the role.

### Limited roles

- A role limited to part of the team keeps only the permissions that work on a single app. Team-wide ones stay ticked, are crossed out and do nothing.
- Its members show **Limited access** and read **Outside your access** on team-wide pages.
- At least one place must stay ticked under **Access**.

### Folders

- A folder is private. It is seen by its owner, by the people it is shared with, by a role scoped to it, by holders of **Manage team settings**, and by instance admins.
- Moving an app into a folder hides it from everybody else. Say so to the user before calling `move_apps_to_folder`.
- A share always includes viewing.

### Two-factor on a role

With `requireTwoFactor`, members without a second factor have no permission at all, in the panel and over the API, until they add one. Whoever turns it on for their own role needs one first.

### Limits and error strings

Name up to 40 characters, description up to 160. An edit applies at once to everyone who holds the role: ask before narrowing one.

| Message | Cause |
| --- | --- |
| `You can only give a role permissions you hold yourself: {permissions}` | Remove the named ones |
| `{n} members still have the {role} role. Move them to another role first.` | Use `update_member` on each, then delete |
| `Default roles can't be deleted. Reset it to its default instead.` | Use `reset_role` |
| `The Owner role always has full access and can't be edited.` | Make another role |
| `This team already has a role called "{name}"` | Pick another name |
