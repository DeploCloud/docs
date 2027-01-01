### Requests

- `POST /api/graphql`, header `Authorization: Bearer deplo_...`.
- `X-Deplo-Team` takes the team's slug or id. Without it the token acts in the first team it reaches. A script that touches one team should always send it.
- Errors come in `errors[]`, many with HTTP 200: check the body, not only the status. See [Conventions](/api-reference/conventions).
- GraphQL operations: `apiTokens`, `createToken`, `updateToken`, `rotateToken`, `revokeToken`. Over MCP none of those that return or change a token work.

### What a token can do

- It acts as its owner. On every call the permissions are the token's, cut to what the owner holds in that team at that moment.
- It reaches a team only while the owner has **Use API tokens** (`manage_tokens`) there.
- Empty **Access** means every such team, also teams joined later. Ticks limit it to teams, projects, folders or apps.
- A token limited to a project, folder or app is refused on team-wide actions: members, roles, registries, git connections, team settings, team export.
- **Instance admin** is a separate switch, shown to instance admins, off in every template. A token with limited access cannot have it.
- Only the owner sees and edits a token. Team admins see counts in **Settings -> Members**.
- Suspending the owner stops the token.

### Templates

| Template | Permission ids |
| --- | --- |
| **Read only** | `view`, `view_logs`, `view_metrics`, `view_activity` |
| **Deploy hook & CI** | `view`, `deploy_apps`, `view_logs` |
| **MCP & AI agents** | `view`, `deploy_apps`, `control_apps`, `view_logs`, `view_metrics`, `view_activity` |
| **App automation** | `view`, `create_apps`, `deploy_apps`, `control_apps`, `configure_apps`, `manage_domains`, `manage_env`, `view_logs` |
| **Agent setup** | The ones above, plus `create_projects`, `create_databases`, `manage_git` |
| **Root access** | Every team permission |

### Life of a token

- The name is required, 40 characters at most. Deplo keeps only a hash: nobody can show the token again.
- Expiry: 30 days, 90 (default), 365, or never.
- **Reroll token** makes a new secret, same name, permissions and access. The old one stops at once, no overlap. Plan it with whoever owns the scripts that use it.
- Editing **Expires** on an expired token brings the same secret back.
- **Last used** is updated at most once a minute.
- A token created with another token cannot reach more or live longer than it.
- A token made by a connected AI client (OAuth) can be edited and revoked, not rerolled.

### Messages

| Message | Cause |
| --- | --- |
| `This token cannot act in team` | The team is outside its access, or the owner lost **Use API tokens** there |
| `This token's user is not a member of team` | Wrong slug, or the owner left |
| `This token belongs to a connected AI client` | Reroll tried on an OAuth client |
| `This API token can't create a token that reaches outside its own scope.` | A scoped token created a wider one |
| `Give the token a name` | Empty name |
