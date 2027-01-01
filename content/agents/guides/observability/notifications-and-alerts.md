### Tools

Permission for all of them: **Manage notifications** (`manage_notifications`), with a role that reaches the whole team.

| Task | MCP | GraphQL |
| --- | --- | --- |
| List channels | `list_notification_channels` | `notificationChannels` |
| Create or replace one | `save_notification_channel` | `saveNotificationChannel(id, input)` |
| Test it | `test_notification_channel` | `testNotificationChannel(id)` |
| Delete it | `delete_notification_channel` | `deleteNotificationChannel(id)` |

Input: `kind`, `name`, `enabled`, `url`, `target`, `emailFrom`, `emailProvider`, `smtpHost`, `smtpPort`, `smtpUser`, `alerts`, `secrets`.

| `kind` | Needs |
| --- | --- |
| `slack`, `discord`, `msteams`, `webhook` | `url`, public HTTPS |
| `telegram` | `target` = chat id, `secrets.secret` = bot token |
| `email` | `target` = address, then `emailProvider` `resend` (default) or `smtp` (port 587 by default). An empty `emailFrom` uses the recipient |
| `push` | Nothing. Each person registers their own browser in the panel: an API call cannot do it |

- Omit `alerts` to get the default set, or to keep the current one on an edit.
- Secrets are write-only. Omit one to keep it. Changing the URL or the SMTP host asks for the secret again.
- Read with an API token, the URL comes back masked. Do not write a masked URL back.

### Limits

- 25 channels per team, 10 push browsers per person in each team.
- 10 tests a minute: `Too many test alerts. Wait a minute and try again.`
- Each message has 5 seconds to be accepted and is tried again after 1 and 5 seconds. Then it is lost: [Activity](/guides/team/activity) is the record.

### Webhook body

A JSON POST with `event` (the alert's key), `title`, `body`, `url` and `ts`.

### How often a lasting problem repeats

| Alert | Again after |
| --- | --- |
| Server offline, app keeps restarting, out of memory, and anything not listed | 30 minutes |
| Server running hot, disk almost full | 1 hour |
| Repeated failed sign-ins | 15 minutes |
| Cleanup failed, server copied, server agent key not renewed | 6 hours |
| Certificate expiring, Git connection, domain points elsewhere | 24 hours |
| Deplo security fix | 3 days |
| Deplo update available, extension log full | 7 days |

### Who gets what

- Server alerts go to the teams with an app or a database on that server.
- Repeated failed sign-ins: more than 5 on one account in 10 minutes. They go to every team of that account.
- Push reaches a person only about apps they can reach. Signing out removes that browser for every team.

### Error strings

| Message | Cause |
| --- | --- |
| `{service} returned {status}` | The service refused it. 404 or 410: the webhook is gone. 401 or 403: wrong token |
| `The address changed, so enter this channel's token or password again` | The URL or host was edited without its secret |
| `A team can have 25 channels. Remove one to add another.` | The limit above |
| `The SMTP server refused it` | Wrong user, password or sender |
