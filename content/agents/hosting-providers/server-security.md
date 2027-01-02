### What a hosting Deplo sets on each server

- Containers run with user ids of their own: root inside an app is not root on the server. Not true on a server accepted with `--no-userns-remap`.
- Processes in a container cannot gain privileges.
- An app cannot open connections to the addresses of the server it runs on, except the public web ports 80 and 443, where the panel and the other sites answer to everybody. The cloud metadata address is blocked too.
- **Not blocked: other machines on the same private network**, and anything else the server itself can reach. If a provider keeps internal services next to customers' servers, separate them with its own firewall or network.
- Outgoing TCP 25 is refused. 465 and 587 are open.
- Customers see the charts of their own apps, not the load of the server.

### The check in the Network tab

It runs from a container like a customer's, and tries what answers on the server, the proxy, containers of other networks and the metadata address. It runs when the server first connects and with **Check again**. It does not look at other machines. GraphQL: `auditServerHostReach(serverId)` runs it, `serverHostAudit(serverId)` reads the last one.

### Adding a server

- The command to copy carries the hosting setup by itself. It stops, changing nothing, when Docker on the machine has containers: `Docker on this server already has N container(s): a hosting Deplo needs a clean server.`
- A machine with fewer than 165536 user ids installs with a warning, and Deplo does not use it until staff accept it.

| Reason on the server's card | Fix |
| --- | --- |
| It cannot keep customers' container users apart | A virtual machine, or accept it |
| The server agent is too old to say | Deplo updates it by itself: wait, then look again. If it stays, update the server in **Settings -> Servers** |

- Accepting: the checkbox under **Advanced** in the add dialog (`acceptSharedUserIds`), or **Origin -> Servers -> Accept this server** (permission **Accept servers for customers**). Ask first: a break-in there can spread to other customers.
- **Stop accepting this server**: apps there keep running, but nobody can deploy, back up or change them until it is accepted again.
- The server Deplo runs on is never refused here: its installer already checked it. It runs customers' apps too.

### Port 25

- It acts at once, with no confirmation. The same menu closes it again. A customer with Single Apps and a Resource package has two teams: open it on the right one.
- One switch for each team: **Origin -> Teams**, or the GraphQL mutation `setTeamSmtp(teamId, open)`, for instance admins. It covers every server the team uses.
- `notApplied` names the servers that did not take it: each takes it when it connects again, or at the team's next deploy there.
- On a standard Deplo the call is refused: nothing is blocked there.
- The customer sees it in **Settings -> Resources**, under **Sending mail directly (port 25)**.

### What is left to sell

- **Origin -> Servers** shows vCPU, memory and disk, sold and left. Memory and disk are never sold twice. vCPUs are sold **vCPUs per core** times: 4 by default, so 16 cores sell 64.
- "Too much" means more was promised than the server has: make it bigger, or move something.
- Disk limits only warn. Watch the free disk of each server.

### Still up to the provider

Updates of the operating system, abuse reports, free disk, and the network around the servers.
