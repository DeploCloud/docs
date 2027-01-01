### Install

- `--hosting` (or `DEPLO_HOSTING=1`) is read at the first start only and never changes later. An update keeps it without the flag.
- Refused, before anything changes, when a Deplo is already there or Docker has any container, stopped ones too.
- Refused when the server has fewer than 165536 user ids for containers. An unprivileged LXC container has 65536. A privileged LXC container and any virtual machine pass. `--no-userns-remap` accepts such a server, with less separation between customers: ask before using it.
- Combines with the other installer flags.

### Origin

- Slug `hosting`, pages under `/extensions/hosting/`. **Origin** is the first item of the main menu, not in **Settings**. Its menu also holds **Teams**, which on a hosting Deplo is no longer in **Settings**.
- It comes inside Deplo. Each start of the panel installs it or brings it to the version that Deplo carries: Deplo 1.0.1 carries 0.2.3. It has no update button, and it cannot be uninstalled, replaced or uploaded.
- If that fails, **Activity** says "The hosting extension that comes with Deplo could not be set up" with the reason. The next try is at the next start of the panel.
- The **Extensions** switch is on and locked on a hosting Deplo.

### Who counts as staff

Instance admins, and anybody with at least one Origin permission. On a hosting Deplo staff without two-factor authentication or a passkey have no staff power until they add one.

| Permission | Label |
| --- | --- |
| `ext.hosting.view_overview` | See the overview |
| `ext.hosting.view_customers` | See customers |
| `ext.hosting.manage_customers` | Manage customers |
| `ext.hosting.view_services` | See services |
| `ext.hosting.manage_services` | Manage services |
| `ext.hosting.manage_products` | Manage products |
| `ext.hosting.view_servers` | See servers |
| `ext.hosting.manage_servers` | Accept servers for customers |
| `ext.hosting.manage_ip_pool` | Manage IP addresses |
| `ext.hosting.search_abuse` | Search the logs |
| `ext.hosting.manage_integrations` | Manage billing integrations |
| `ext.hosting.manage_email` | Manage emails |
| `ext.hosting.manage_settings` | Manage settings |

They reach the whole instance, no role has them, and an instance admin gives them person by person, in **Settings -> Users**, menu of the person, **Manage user**, **Origin extension** (GraphQL: `extensionGrants` of the user).

### When each step of Start selling is done

| Step | Done when |
| --- | --- |
| Your brand | A brand is set in **Settings -> Platform -> Branding** |
| Domain for the Apps | **App addresses** is set in **Settings -> Platform -> General**. Point a wildcard record at the server first. Apps that already have an address keep it |
| IP addresses | At least one address has a use |
| Email | **Email sending** is set and one test was sent from **Origin -> Email** |
| Backups | A server is on and reports free disk |
| First product | One product is on sale |
| Billing system | An integration called at least once |

- **Continue the setup** opens the first step that is left.
- **Skip** needs **Manage settings**. **Bring back** undoes it. The steps that open **Settings -> Platform** or **Servers** need an instance admin.
- **Prepare a product** creates `n8n-small`: n8n with 1 vCPU, 2048 MB of memory, 10 GB of disk, 10 GB of backups and a shared address, not on sale.

### Emails and settings

- **Origin -> Email**: the welcome text, one for each language (English, Italian, Spanish, German, French, Brazilian Portuguese). Placeholders: `{link}` (required, not in the subject), `{name}`, `{service}`. The test goes only to an email that has an account in this Deplo. If a customer got no welcome email, send the test first to see whether Deplo can send.
- **Origin -> Settings**:

| Setting | Default | Range |
| --- | --- | --- |
| Longest wait for a new App | 10 minutes | 1 to 60 |
| Grace period | 7 days | 0 to 365 |
| vCPUs per core | 4 | 1 to 32 |
| Connections log | 30 days | 1 to 3650 |
| Visits log | 90 days | 1 to 3650 |
| Requests of the billing system | 12 months | 1 to 60 |
| Staff activity | 24 months | 1 to 60 |

The grace period, the vCPUs per core and the two logs are the same values as in the panel's own settings.
