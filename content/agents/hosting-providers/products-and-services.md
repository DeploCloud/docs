### Products

- Two kinds. **Single App**: the order creates a team with one app from the App Store. **Resource package**: the order creates an empty team.
- Product id: lowercase letters, numbers and dashes, 64 at most, fixed after the first save. A new product is not on sale, and an order for it gets `product_not_found`.
- Ready sizes: 1 vCPU with 2 GB and 10 GB of disk, 2 with 4 and 40, 4 with 8 and 80. They only fill in the fields.
- A product cannot be deleted, only taken off sale with **Stop selling**.
- Limits: vCPU, memory, disk, backup space, processes, bandwidth. A Resource package also has apps and databases. Empty means no limit and no room reserved on a server. Putting a product with no limits on sale asks for a confirmation.
- Extras: any of those limits, plus dedicated IP addresses. An extra raises the limit, or becomes the limit where there is none.
- An app that asks for a secret cannot be sold. An app that opens ports can only be sold with a dedicated address.
- A change counts for new orders and plan changes. **Stop selling** refuses new orders and leaves the services running.
- **Upgrade link** (last step, https only): the address customers see to buy a bigger plan.

### What limits do

| Limit | Effect |
| --- | --- |
| vCPU and memory of a Single App | Enforced on the app |
| Disk and backup space | A warning at 80%, to the team (alert `team_usage_high`) and to billing (`service.usage_warning`, once a month for each). Nothing stops at 100% |
| The rest, and the totals of a Resource package | Shown to the customer, not enforced |

When Deplo picks a server it counts vCPU (cores times **vCPUs per core**), memory and disk. Nothing else. With no room, or no free address of the kind the product needs, the order is refused with `no_capacity` and nothing is created: there is nothing to try again in Deplo, the order must be sent again.

### What the customer can do

- Single App: see it, redeploy it, go back to an earlier deploy, start and stop it, manage domains, password protection, variables, backups, logs, metrics, members, roles and alerts. Not: create, configure, move or delete apps, open the console, make cron jobs or databases.
- Resource package: everything in their team except deleting the team.
- This is the most any member of the team can do, owners included. An instance admin sees it in **Origin -> Teams -> Limit permissions**.

### States of a service

| State | Meaning | From here |
| --- | --- | --- |
| In preparation (`provisioning`) | Being created. After the longest wait (10 minutes by default) it becomes Failed | |
| Active | Works | Suspend, Close, Move |
| Suspended | Stopped, data kept. Visitors read "This service is temporarily unavailable." | Reactivate, Close |
| Closing | Stopped, deleted at the end of the grace period | Cancel closure, which leads to Suspended |
| Deleted | Gone, with data and backups | |
| Failed | Nothing left behind. The reason is on its page | Try again, Close |

- With a grace period of 0 a closure deletes at once and cannot be cancelled. Ask for a confirmation before you close anything, and say the date.
- A service suspended by staff answers billing with `suspended_by_staff`: only staff can reactivate it.
- **Move**: Single App only, active, nothing else running on it, and another server with room. The app is offline while its data is copied. Addresses given by hand are lost, billing is told the new one, and the customer must point their own domain to it.
- A change of plan must stay in the same kind and the same app (`different_service_type`). It is refused with `plan_too_small` when the disk in use is over the new plan. A new vCPU or memory value restarts the app.

### Customers

- The activation link lasts 7 days and works once. The button to send it again is there only while the customer has no password. It becomes **Create a new activation link** when billing sends the links: Deplo then shows the link once, to copy and give to the customer. Either way the old link stops working.
- **Link an existing user** is for an email that already has an account in this Deplo (`email_in_use`). Staff accounts cannot be linked. It is final, so check first that it is the same person.
- Single Apps and Resource packages of a customer are in two teams. The one with the Single Apps is called `<customer> apps`.
- **Export the data** gives JSON: account, orders, services, addresses and activity. A big one comes in parts.
