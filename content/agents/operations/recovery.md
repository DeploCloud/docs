### What needs a shell

Nothing here has an API or an MCP tool. Everything runs as root on the machine Deplo runs on, with `/usr/local/bin/deplo`, which the installer writes:

| Command | What it does |
| --- | --- |
| `deplo recover list` | Every account: username, email, and whether it is admin, owner or suspended |
| `deplo recover password <user> [new]` | `<user>` is a username or an email. No password: it prompts. `-`: generates one and prints it. 8 characters at least. Signs out every session. Does not touch two-factor or a suspension |
| `deplo recover owner <user>` | Instance owner, instance admin, not suspended. The previous owner stays an admin |
| `deplo recover admin <user>` | Instance admin |
| `deplo recover unsuspend <user>` | Lifts a suspension |
| `deplo recover panel-address <address>` | A domain or an IPv4, or `-` for the generated address, which also turns the backup address back on |
| `deplo recover database [file]` | Restores Deplo's own database |
| `deplo logs [lines]` | Follows the panel's log, 200 lines by default |
| `deplo restart`, `deplo update` | Restarts or updates Deplo |

There is no command that resets two-factor: another instance admin does it, or `resetUserTwoFactor`.

### panel-address

- It is applied at the next start of Deplo, through the server agent of Deplo's own machine. That agent must be connected.
- A Cloudflare Tunnel of the panel is turned off, unless it serves that same name.
- It changes nothing when the panel sits behind a proxy Deplo does not manage.
- `deplo recover server-address` also exists. It does not replace an address typed by hand under **Free domains point at**.

### recover database

- Without a file it takes the newest `/opt/deplo/backups/pre-update-*.sql.gz`. Deplo writes one before each update and keeps the last three.
- Every run of `deplo update` makes a new copy first, even with nothing to install. After one, the newest copy is of the broken Deplo: pass the older file by name.
- It asks for the word `restore`, saves the database as it is to `/opt/deplo/backups/before-restore-<date>.sql.gz`, then restores. To undo it, run the command again with that file.
- The version goes back only when a `.image` file sits next to the copy, as with the ones Deplo makes. A dump made by hand keeps the installed version.
- It holds Deplo's settings only: apps, teams, domains, history. App data is in volumes on the servers and is not touched.
- **Ask before running it:** everything changed in Deplo since the copy is lost.
- Automatic updates do not know the restored version was a choice: they install the newest again at the next window. Turn them off.

### Rebuilding on a new machine

- `DEPLO_SECRET` encrypts every stored secret and the identity of the servers. Change only that line: `DEPLO_DB_PASSWORD` in the new `.env` belongs to the new database.
- Keep the order: secret first, database second. `deplo recover database` restarts Deplo with the new file.
- Without `--domain` the new panel answers only on its generated address, even if the restored database knows the domain.
- The panel had no domain: install without `--domain`. Its address changes with the IP, so click **Reinstall server agent** on every other server too, and update webhooks that name the old address.
- Set **Free domains point at** to **Manual** before any `deplo restart`: saving it is what renames the free addresses from the old IP to the new one. An app's own domains need their DNS changed by hand.
- With the old secret and database, Deplo opens its own encrypted backups. The recovery key of a destination is needed only for a file restored without them.
- The two files do not hold `/opt/deplo/data`: uploaded code and installed extensions. Upload both again, or copy that folder too.
- The lost Deplo was on canary releases: run `deplo update` after the restore, since the installer put the stable one.
- A backup kept on the lost machine is lost with it. Only S3 destinations and other servers survive.
- If the machine still runs, a move from the panel is safer than all this.
