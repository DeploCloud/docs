### Installer flags for a template

| Flag | Behaviour |
| --- | --- |
| `--yes` | Takes every default. It never agrees to replace another panel already on the server |
| `--owner-email`, `--owner-password` | Only together. The password needs at least 8 characters |
| `--domain <d>` | The panel answers on that domain over HTTPS, and on the generated address too |
| `--email <e>` | Contact address for Let's Encrypt |
| `--version <v>` | A fixed Deplo version instead of the latest |
| `--check` | Runs the checks and exits, changing nothing |
| `--log-file <p>` | Where the transcript goes |
| `--plain`, `--no-color`, `--quiet` | Output for logs |

The installer runs as root and needs the ports 80 and 443 free and open.

### The temporary password

- `DEPLO_OWNER_PASSWORD` can replace `--owner-password`: `curl ... | DEPLO_OWNER_PASSWORD='...' bash -s -- --yes --owner-email ...`. It keeps the password out of the process list. The installer hides it in its own log in both cases.
- In cloud-init the password stays in the user data either way: whoever can read the user data can read it. It must be new for each order, and it stops working once the customer chooses their own.
- Until the first sign-in is finished, the account has no admin power. The customer is asked for a name (the handle comes from it and can be changed), a new password and a team name.
- If the Deplo already has an account, both flags do nothing and the installer prints `An account already exists`. A template must never be a snapshot of an installed Deplo: every copy would share the same secrets and the same account.

### The generated address

- IPv4: `deplo-` plus 8 hex digits, two for each number. `203.0.113.10` is `deplo-cb00710a.deplo.site`.
- IPv6 only: `deplo-v6-` plus the groups with dashes. `2001:db8::10` is `deplo-v6-2001-db8--10.deplo.site`. When the zeros are at the start or at the end, the address is written in full, without the double dash.
- With `--domain`, the generated address goes on working as the **Backup address** (**Settings -> Platform -> General**). The owner can turn it off there, or with the GraphQL mutation `setPanelFallback(enabled: false)`. It cannot be turned off while it is the only address.

### `--domain` and DNS

- A domain that does not resolve yet does not stop the install: a warning, and the generated address answers.
- A domain that resolves to another IP: the certificate fails until the record is right.
- One domain for every customer needs one DNS record for each server: a single wildcard record sends every name to the same IP. Create the record with each order through the API of the DNS provider, or run a DNS server that reads the IP from the name.
- Use a domain apart from the provider's main one: customers' servers answer on it, and blocklists follow the domain.

### What the installer does not do

It sends no email. The welcome email, the address in it and the proof that the install ended are up to the provider. A simple proof: the address answers over HTTPS.
