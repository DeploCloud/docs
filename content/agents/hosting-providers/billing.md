### Connection

- **Connect a billing system** has five steps: the system, its address, the module, the key, a try. The key and the secret are shown in the fourth, with **Hostname**, for WHMCS in the fields **Password** and **Access Hash**. If they are lost, make new ones with **New key** and **New secret** in **Connection**.
- The last step ends by itself at the first call, for example **Test Connection** in WHMCS. **Check for calls** looks at once.
- Each integration has a name of its own: `There is already one with this name.`
- Base address of the API: `https://<panel>/api/extensions/hosting/hooks/billing/v1`. Key in `Authorization: Bearer`. The [Billing API](/api-reference/billing-api) has every field.
- Key and secret are shown once. **New key** stops the old one at once. **Turn off** refuses every request and sends no more notices. Turning it on again needs a new key.
- The address of WHMCS must be https. An address on a private network needs an instance admin to allow it.
- **Accept orders only from these IP addresses**: 100 at most, single addresses, no ranges. Empty means any address with the right key.
- Requests a minute: 120 by default, 1200 at most.
- **Requests** lists what this integration asked. A request with a wrong key is not there: look for the error in the billing system.

### Orders

- `POST /services` answers 202 while the service is prepared, and 200 when it already exists. The same order sent twice gives the same service. The same order id with other data gives `order_conflict`.
- The result comes as a notice, or by reading the service.
- An order with a domain for a Resource package is refused.

| Status | Codes |
| --- | --- |
| 400 | `invalid_request` |
| 401 | `invalid_key` |
| 403 | `ip_not_allowed`, `staff_account` |
| 404 | `not_found`, `service_not_found`, `customer_not_found` |
| 409 | `order_conflict`, `email_in_use`, `different_service_type`, `plan_too_small`, `service_not_ready`, `service_failed`, `service_closed`, `service_not_closing`, `service_moving`, `customer_activated`, `customer_no_access`, `customer_shared`, `suspended_by_staff`, `app_in_another_team` |
| 422 | `product_not_found`, `addon_not_available`, `invalid_value` |
| 429 | `rate_limited` |
| 503 | `no_capacity`, `server_unreachable`, `unavailable` |

### Notices to the billing system

- Types: `service.ready`, `service.failed`, `service.usage_warning`, `service.deleted`, `service.address_changed`, `service.state_changed` (only for what staff did, usually within a few minutes), `connection.test`.
- Signed in `X-Deplo-Signature` as `t=<seconds>,v1=<HMAC SHA-256 of "t.body">`.
- An answer is awaited for 8 seconds. A notice that fails is sent again after 1, 2, 5, 15, 30 and then every 60 minutes, for 24 hours.

### WHMCS module

- Version 0.9.0. Needs Deplo 1.0.1 or later with `--hosting`, PHP 8.1 or later with cURL. Tested on a simulator of WHMCS 8.13, 9.0 and 9.1, not yet on a licensed one.
- Copy the folder, do not link it: with a symbolic link the notices cannot find WHMCS.
- **Test Connection** creates the table `mod_deplo_events`: the database user needs the `CREATE` permission that first time.
- **Secure** is required, except for localhost.
- After an order WHMCS shows "Deplo is preparing this service" as an error, in the Module Queue too. It goes away when the notice arrives.
- Quantity above 1 is refused: in WHMCS choose "Multiple Services", not "Scaling Service". WHMCS product addons are refused too.
- "Wrong signature": the secret is wrong, or the clocks differ by more than 5 minutes.
- Staff buttons on the service: **Resend activation link**, **Cancel the closure** (then **Unsuspend**).
- Terminate a service before deleting it, or its client, in WHMCS: deleting does not reach Deplo.

### Extras in WHMCS

Configurable Options, type Quantity, or a dropdown whose values start with a whole number (`1024|1 GB more`). The text after the bar is what the customer reads. The product in Deplo must allow the same extra.

| Name | Adds |
| --- | --- |
| `deplo_memory_mb` | MB of memory |
| `deplo_cpu_millis` | Thousandths of a vCPU: 1000 is one |
| `deplo_disk_gb` | GB of disk |
| `deplo_backup_gb` | GB of backups |
| `deplo_dedicated_ips` | IP addresses |
| `deplo_processes`, `deplo_apps`, `deplo_databases`, `deplo_bandwidth_mbit` | The limit of the same name |
