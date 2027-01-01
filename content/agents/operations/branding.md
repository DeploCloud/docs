### Operations

Instance admins only. Query `instanceBranding`, mutations `updateInstanceBranding`, `updateInstanceEmail`, `sendInstanceTestEmail`. The MCP tool `get_instance` reads both. Each save is written to Activity.

### Limits

| Field | Limit |
| --- | --- |
| Name | 40 characters. Empty goes back to Deplo |
| Sender name, sender address | 80 characters |
| Signature | 1000 characters, one text for every language |
| Links | 500 characters, `https://`, `http://` or `mailto:` |
| Images | PNG, JPEG, WebP, SVG, GIF or ICO, up to 2 MiB |

- With only one of the two logos, it is used on light and dark.
- **Powered by Deplo** is on by default, and shows only once there is a custom name or image.
- **Links to the manual** is on by default.

### Instance email

- Off by default. It is separate from each team's notification channels.
- It needs a provider and a sender address. Errors: `instance.email.off` (no provider), `instance.email.senderMissing` (no sender address), `instance.email.keyMissing` (Resend without a key).
- SMTP port 587 by default. The SMTP host must be a public one: a LAN address is refused.
- Changing the provider or the SMTP host clears the saved password or key: send it again.
- With no sender name, emails come from the bare address. The name of the instance is not used in its place.

### What keeps saying Deplo

- The Updates tab, the version, About and the usage statistics switch.
- Authenticator entries and passkeys made before the change.
- A GitHub App created before. A new one takes the first 27 characters of the name, plus a suffix.
