### Uses of an address

| Use | Who gets it | Open ports |
| --- | --- | --- |
| Not configured | Nobody. Log search does not look at it either | No |
| Shared | Every customer without an address of their own | No |
| Dedicated | One customer. New orders for a dedicated product take one by themselves | Yes |

- The page shows one server at a time. The use of an address that somebody has cannot be changed there.
- The usual address of the server can only be shared: apps without one of their own go out from it.
- Permission: **Manage IP addresses** (`ext.hosting.manage_ip_pool`).

### Subnets

- The network provider must already route the subnet to the server. Deplo puts each address on the server when it is given.
- **One address per customer** is like Dedicated. **All to one customer** gives the whole range to one team: nothing happens until **Choose the customer**, then that customer picks an address for each app in **Settings -> Resources**. **Shared by everybody** cannot open ports.
- **Addresses never given**: one on each line, under **Manage**. Usually the network, the gateway and the broadcast address.
- To change or remove a subnet, take back the addresses in use first.

### Giving and taking back

- Only active and suspended services on the same server, with nothing else running on them, can get an address. With none: `No service on this server can get an address now.`
- The apps of the service answer on it and go out from it. The customer must point their own domains to it.
- **Take back** is refused (`address_is_main`) for the only address of a product sold as Dedicated.
- After it is taken back, domains that point to it stop working, and the ports open on it close or move to another address of the service. Ask before doing it.
- Billing is told both times (`service.address_changed`), if the integration has an address for notices.
- **History** keeps who had an address for 24 months after it is taken back, and shows the last 200. Looking at it is recorded.

### Log search

| | Connections | Visits |
| --- | --- | --- |
| What | Connections the apps opened to the outside | Visits to the sites of the apps |
| Needs | Address, time | Address, time, domain |
| Optional | Destination port | |
| Proves who | Yes, when one customer matches | No: it shows who has the domain today |

- On a shared address several customers can match: `The log shows lines of more than one` names them. The time of each line, or the destination port, tells them apart.
- **Before and after**: 1, 5, 15 (default), 60, 360 or 1440 minutes.
- The port is the one that was contacted (25 for email), not the source port that reports often give.
- A line proves that a connection or a visit happened, not what was in it. No line does not prove that nobody used the address: logs can miss lines.
- Each search is recorded with the name of who made it, in **Origin -> Settings -> Staff activity**.
- Permission: **Search the logs** (`ext.hosting.search_abuse`). For instance admins there is also the GraphQL query `searchNetworkLogs(ip, at, windowMinutes, port, destination, host, visitor)`.

### How long logs are kept

Connections 30 days, visits 90 days, from 1 to 3650 in **Origin -> Settings**. Each log takes 10 GB at most on each server, then the oldest days go first. GraphQL: `setNetworkLogDays`. These logs hold personal data: the provider must check what the law of its country asks.
