### Limits on signing in

- 8 tries a minute and 32 an hour per account. A good sign-in clears the count.
- More than 5 failures on one account in 10 minutes send **Repeated failed sign-ins** to that account's teams, when the alert is on.
- Do not try passwords or codes for the user. Ask them to do it.

### Who can fix what

| Problem | Who | Where |
| --- | --- | --- |
| Password | Instance admin | **Settings -> Users -> Manage user**, or `updateUserAdmin` with `newPassword`. It applies on save and no email is sent |
| Two-factor | Instance admin | **Danger zone -> Reset two-factor**, or `resetUserTwoFactor` |
| Passkeys | Instance admin | **Remove passkeys**, or `resetUserPasskeys` |
| Suspended account | Instance admin | **Reactivate account** |
| The instance owner's account | Only its owner | From the machine: the commands below |

An admin cannot reset their own two-factor from **Users**: it is in **Settings -> Security** and asks for a code.

### Commands on the machine Deplo runs on

They need root and skip every permission check: run one only when the user asks for it and has shell access of their own.

| Command | Effect |
| --- | --- |
| `deplo recover list` | Every account, with the owner and the suspended ones marked |
| `deplo recover password ada` | Asks for a new password and signs out every session. `-` at the end generates one and prints it |
| `deplo recover owner marco` | Makes marco the instance owner and an admin, and lifts a suspension. The old owner stays an admin |
| `deplo recover admin ada` | Makes ada an instance admin |
| `deplo recover unsuspend ada` | Lifts a suspension |

- `deplo recover password` does not touch two-factor: the next sign-in still asks for a code.
- `deplo recover owner ada` stops with `@ada already owns this instance` when she is the owner already. To clear the owner's two-factor, another account must become the owner first and then reset it. With only one account on the instance, Deplo has no command for it: say so.

### Messages through the API

`/api/graphql` answers HTTP 200 with the reason in `errors[].extensions.code`: `UNAUTHENTICATED`, `FORBIDDEN`, `TWO_FACTOR_REQUIRED` and the others listed in [Permissions](/reference/capabilities). HTTP 403 comes only when `X-Deplo-Team` names a team the token cannot act in. `/api/mcp` does answer 401 and 403.

| MCP message | Cause |
| --- | --- |
| `That API token is not valid` | Revoked or expired. The user connects the agent again |
| `The team "Acme" has turned off MCP access` | **Allow AI agents** is off in the team's **Settings -> General** |
| `You may not connect AI agents to the team "Acme"` | The user's role lacks **Connect AI agents** (`manage_mcp`) |

### Something is missing

- A missing page or button is nearly always a missing permission: compare `whoami` with [Permissions](/reference/capabilities).
- **Console**, **Cron jobs** and previews also hide when the feature is off in the app's settings, and **Console** when the app is not running.
- A folder share changes nothing on the member's page. See it with `list_folder_access`.
- Somebody who sees nothing at all: the team requires two-factor and they have none, or their role reaches almost nothing.
