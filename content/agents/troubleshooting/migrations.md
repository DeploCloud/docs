Start from the log: **Show log** on the page, or **Past migrations** for an older run. Lines marked **Needs you** stop an app from running; **Notes** are information.

### Connecting

| Message holds | Cause and fix |
| --- | --- |
| `is not one this machine trusts` | Self-signed or expired certificate. Use plain http. For another Deplo there is no http fallback: give it a valid certificate |
| `which is what an IP address gets` | An `https://` address with an IP. Use the panel's name |
| `but nothing is running behind it` | A proxy or Cloudflare answers with 502 to 504 or 520 to 527 |
| `Nothing is listening at` | Wrong port: 3000 for Dokploy, 8000 for Coolify |
| `That address does not resolve` | Wrong name or missing DNS |
| `no route to it from this machine` | A private network. An instance admin has to run the migration |
| `That is a Deplo` | Use **Between Deplo** and a token that starts with `deplo_` |

### Agent on the old machine

- It connects out to the panel's address. No port has to be open on the old machine.
- The address in the row must be the machine's own. Cloudflare's address, or another machine's, gives empty volumes or a refusal.
- `already runs Deplo's agent for another Deplo`: that machine is a live server of another Deplo. Never remove that agent, its panel would lose the server.
- The agent goes away when the run ends, except when some data is still missing. After three failed tries the page shows **Agent still installed** and a command for root. Remove it only when nothing is left to copy.
- Leaving the wizard before starting removes the agents after ten minutes.

### Data

| Message holds | Cause and fix |
| --- | --- |
| `nothing was copied out of` | The volume is empty, or the address is another machine's. Check before accepting |
| `there is no such volume there` | Wrong machine, or the service never ran |
| `is a single file, and the server agent on the` ... `is too old` | Update the agent of the host the message names, old or new |
| `is also used by` (1.0.1: `is also mounted by`) | The target folder belongs to another app. Nothing was written |
| `entries did not come across` | Links that leave the volume, sockets, pipes, devices. Usually harmless |
| `has` ... `free of` | Less than 5 GiB or 10% free. Written during the copy, after services started to stop: check the disk before starting |

- **Copy the data again** asks for the old panel's key again. It reads the old disk, so the old server and its agent must still be there.
- It overwrites what the app has here.

### Takeover

- State survives a restart of the machine and of the installer: running it again resumes.
- `The server agent did not install`: run `/opt/deplo/install.sh` again, or the command of the server in **Settings -> Servers**.
- Log: `/var/log/deplo-takeover.log`, or `journalctl -u deplo-takeover`.
- After the old panel is deleted nothing here can bring it back.

### Ask the person first

Never click **Deploy anyway**, **Start anyway** or **Remove from Deplo** for a service whose data is missing without a clear yes: it is the only step here that loses data.
