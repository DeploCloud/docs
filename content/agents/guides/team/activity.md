### Reading it

| Way | Call |
| --- | --- |
| MCP | `list_activity`, `limit` 1 to 200. It has no filters: read more rows and filter them yourself |
| GraphQL | `activity(actorUserIds, types, resourceIds, from, to, cursor, limit)`, `limit` 20 by default, 200 at most |

Permission: **View the activity log** (`view_activity`). A member limited to part of the team reads only the events of what they can reach. The **Activity** tab of a member also needs **Manage members** (`manage_members`).

- `from` and `to` take ISO 8601 dates. `from` is included, `to` is not.
- `actorUserIds: ["system"]` reads what Deplo and Git providers did by themselves.
- For the next page, pass the last row's `cursor`.
- Several values in one filter widen the result. Two filters narrow it.
- `resourceIds` takes apps, databases, folders and projects. It drops every event tied to none of them, like adding a member.

### A link to a filtered view

The page's address holds the filters, so you can hand the user a ready one:

| Parameter | Value |
| --- | --- |
| `actor` | User ids, or `system` |
| `event` | Event types |
| `resource` | App, database, folder or project ids |
| `range` | `1d`, `3d`, `7d`, `30d` |
| `from`, `to` | `YYYY-MM-DD`, in UTC |

Example: `https://deplo.example.com/acme/activity?range=7d&actor=system`

### What is in it

- Every change made in the team: by a person, by an API token or an AI agent in the name of its owner, or by Deplo.
- Event types: deployments, apps, security updates, projects, domains, variables, databases, backups, backup destinations, cron jobs, members and roles, tokens and two-factor, servers, integrations, instance settings, Docker cleanup.
- Names and actions, never secret values.
- The same action repeated back to back on one day is one entry, like "3 times".
- People who left the team stay in the **User** filter.

### How long it is kept

365 days by default. An instance admin sets 30 to 3,650 days in **Settings -> Platform -> General -> How long to keep** (`setHistoryRetention`). Older events are deleted for good, so export what must be kept longer.

### Extensions (beta)

With beta features on and an extension that has run, the page has two tabs, **Team** and **Extensions**. Each line under **Extensions** is one run: what started it, what it changed, and every action it asked for, **Allowed** or **Denied**.

### When to use it

- "Who changed this?" and "what happened before it broke?": filter on the app and read the events before the first failed deploy.
- It is not a log of the app: use [Logs](/guides/observability/logs).
- It sends nothing: use [alerts](/guides/observability/notifications-and-alerts) to be told.
