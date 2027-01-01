### You are the agent
Follow `https://deplo.build/agent-setup.md` from top to bottom. It holds the sizing table, the plans, every sentence to say and where to stop. This page is for the user.

### Who does what
| You | The user |
| --- | --- |
| Read the projects and size the server | Says how many visits they expect and where from |
| Name one plan, or run the installer over SSH | Buys the server, or gives its IP and user |
| Show the setup link once | Opens it and chooses the password |
| Send the connection link | Clicks **Create token** and pastes the result |
| Install the connection, call `whoami` | Restarts you and writes `continue Deplo setup` |

### The connection
- MCP endpoint: `https://deplo.example.com/api/mcp`. One API token per agent, shown once.
- Link that opens the wizard ready to go: `https://deplo.example.com/settings/mcp?agent=claude-code&step=permissions&preset=agent`. In the panel it is **Settings -> AI agents**.
- `agent` values: `claude-code`, `codex-cli`, `gemini-cli`, `cursor`, `vscode`, `windsurf`, `antigravity`, `claude-web`, `chatgpt`, `other`.
- `preset` values: `readonly`, `ci`, `mcp`, `automation`, `agent`. Another value falls back to `mcp`.
- Life of the token: 90 days by default. The user can choose 30, 90, 365 days or never.

### What the "Agent setup" preset can do
`view`, `create_apps`, `deploy_apps`, `control_apps`, `configure_apps`, `manage_domains`, `manage_env`, `create_projects`, `create_databases`, `manage_git`, `view_logs`.

It cannot delete apps, databases or projects, manage members or servers, or read secret values. It can remove domains, variables and Git connections: ask first. Each permission is limited to what the user has in that team.

### Where each agent keeps the connection
| Agent | File or command |
| --- | --- |
| Claude Code | `claude mcp add`, user scope. Remove an old one with `claude mcp remove Deplo -s user` |
| Codex CLI | `~/.codex/config.toml` |
| Gemini CLI | `~/.gemini/settings.json` |
| Cursor | `~/.cursor/mcp.json` |
| VS Code | The user `mcp.json` |
| Windsurf | `~/.codeium/windsurf/mcp_config.json` |
| Antigravity | `~/.gemini/config/mcp_config.json` |

### When it fails
| You get | Cause and fix |
| --- | --- |
| No Deplo tools | The client was not restarted, or the entry did not load. Install it again, then a full restart |
| `401` | Token wrong, revoked or expired. Ask for a new one |
| `403` | AI agents are off for the team, or a permission is missing. Say which |
| SSH asks for a password | Do not ask for it. Give the user the install command, then ask only for the `Dashboard` line |

### GitHub
The user connects it at `https://deplo.example.com/settings/git`. Then `list_git_sources` shows the repositories Deplo can read.

### Never
Ask for a password, repeat a token in the chat, or deploy before the user asks. Never advise a reinstall of the server from the hosting panel: it erases Deplo and its data.
