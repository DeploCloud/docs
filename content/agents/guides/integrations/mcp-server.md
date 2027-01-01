### Read the manual

- `https://deplo.build/docs/llms.txt` lists every page. Add `.mdx` to a page's address for plain text with these notes.
- Every tool, with its permission: [MCP tools](/api-reference/mcp-tools).

### Connection

- Endpoint: `/api/mcp` on the panel's address, Streamable HTTP. Header `Authorization: Bearer deplo_...`. Web clients use OAuth and need https.
- `X-Deplo-Team` (slug or id) sets the default team. Without it, the first team where the connection works.
- Limits: 120 requests a minute per token. A result is cut at 60,000 characters and keeps the end. Lists return 50 items with `total` and `hasMore`; use `limit` and `offset` where the tool has them.

### Teams

- Call `whoami` and `list_teams` first. Every call runs in one team.
- Every tool takes `team` (id or slug). It is the only way to switch: there is no current team to change.
- `find` searches all teams at once and says where each result is.
- The list of tools comes from the permissions in the default team. Another team can refuse one of them.

### What lets an agent act

All of these, in each team:

| Gate | Where | If missing |
| --- | --- | --- |
| **Allow AI agents**, on by default | The team's **Settings -> General**, needs **Manage team settings** | `has turned off MCP access` |
| **Connect AI agents** (`manage_mcp`) | The role of the token's owner | `You may not connect AI agents to the team` |
| **Use API tokens** (`manage_tokens`) | The role of the token's owner | `This token cannot act in team` |
| The token's **Access** | The token | `This connection has no access to the team` |
| The permission of the action | The token and its owner's role, whichever is less | The tool is not listed, or the call is refused |

Instance tools (servers, cleanup, the instance itself) also need the token's **Instance admin** switch, off in every template.

### Templates

| Template | Permissions |
| --- | --- |
| **MCP & AI agents**, the default | View, deploy apps, start and stop apps, logs, monitoring, activity |
| **Agent setup** | View, create, configure, deploy, start and stop apps, domains, variables, create projects and databases, git connections, logs |
| **Root access** | Everything the person can do in the team |

With the default an agent cannot create an app, change a variable or restart a database. Ask the person to **Edit** the agent in **Settings -> AI agents**; the change works on the next call. Most clients must reload to see new tools.

### Always refused

Over MCP, whatever the token holds:

- reading a secret: `reveal...` operations and anything that returns a credential, creating a token included;
- running a command in a console;
- changing a token, signing in, passkeys;
- starting, retrying, cancelling or finishing a whole-Deplo move.

The reason is that a secret in a model's context cannot be taken back. Do not look for another way: send the person to the panel. Variables that are not marked **Secret**, compose files and logs are readable and may hold passwords: do not repeat them.

`graphql_query` and `graphql_mutate` reach what no tool covers, with the same refusals. Look at the schema first with `__type`.

### Token life

- In 1.0.1 the first **Create token** in **Settings -> AI agents** reloads the page before it shows the setup. The token exists but its secret is lost: a second click creates one that is shown. Delete the first one.
- Default 90 days; 30 days, one year or never. An expired token answers `That API token is not valid.`
- Changing **Expires** in **Settings -> API tokens** brings the same token back.
- An OAuth client shows in the same list under its own name. It has no reroll: disconnect it and connect again.
- **Remove** deletes the token at once, in every team.

### Ask the person first

Tools with `destructiveHint` delete or overwrite. Name the app, the team and what is lost, then wait for a yes: deleting an app, a database or a backup, `wipe_database`, `restore_backup`. A refused call is an answer: report it with the name of the missing permission.
