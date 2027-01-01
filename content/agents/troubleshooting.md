### Diagnose in this order

1. Find the resource: `find` searches every team of the token and says which team each hit is in. Pass that team as the `team` argument of every later call.
2. Read the last deploys: `list_deployments` with the app's id. The newest one in `error` decides whether this is a build, a deploy or a runtime problem.
3. Read its build log: `get_deployment`. The cause is in the last lines marked as errors.
4. If the last deploy is `ready`, look at the containers (`get_app_runtime`) and at what the app prints (`logs`).
5. If the app runs and only its address fails, read the domain (`list_domains`) and check it again (`verify_domain`).
6. If several apps on one server fail together, read the server (`get_server`).
7. To learn what changed before the failure, read the activity (`list_activity`).

| Tool | Permission |
| --- | --- |
| `find`, `list_deployments`, `get_deployment`, `get_app_runtime`, `list_domains`, `get_server` | `view` |
| `logs` | `view_logs` (**View logs**) |
| `list_activity` | `view_activity` (**View the activity log**) |
| `verify_domain` | `manage_domains` (**Manage domains**) |
| `deploy_app` | `deploy_apps` (**Deploy apps**) |

### Things that look like a failure and are not

- A deploy in `error` while the site still answers: the previous version keeps serving.
- A setting saved and not visible in the app: variables, source, build settings, resources and storage apply with the next deploy.
- A readiness check marked as skipped could not run. It is not a pass.
- A refusal (`FORBIDDEN`) means the token or its owner lacks that permission in that team. Do not retry it another way: name the permission to the person.

### Before you change anything

- Quote the exact message to the person, then propose one change at a time.
- Ask first when the fix can lose data or stop a working app: rebuilding or deleting a database, restoring a backup, removing storage, deleting an app, taking a server out.
- The value of a secret variable cannot be read back. Never ask the person to paste it in a chat: they type it in the app's **Environment** tab.

### What to put in a bug report

App, server and team names, the time with its timezone, the exact error, the id of the failed deploy and of the last good one, the version of Deplo. Never include variable values, tokens or the setup link.
