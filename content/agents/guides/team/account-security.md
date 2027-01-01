### Nothing here works with an API token

Password, two-factor, passkeys, devices and ownership need a person signed in to the panel. A token gets `An API token can't access {what}. Sign in to the dashboard to do that.` Guide the user through the page, and never ask them for their password, a code or a recovery code.

### Password

- 8 to 200 characters, with a number, a lowercase letter, an uppercase letter and a special character. Not one found in a known data breach.
- Changing it ends every other session. With two-factor on, it ends the current one too: `Password changed. Sign in again with the new one.`
- You sign in with the email or the username.

### Two-factor

- Six-digit codes that change every 30 seconds, from any standard authenticator app.
- 10 recovery codes, `xxxxx-xxxxx`, each used once. **New recovery codes** replaces the whole set. At sign-in, **Use a recovery code** switches the field.
- It cannot be turned off while a team or a role of the user requires it, unless the account has a passkey.
- Phone and codes both lost: an instance admin opens **Settings -> Users -> Manage user -> Danger zone -> Reset two-factor** (`resetUserTwoFactor`). The instance owner's account is closed to other admins: see [Sign-in and access](/troubleshooting/sign-in-and-access).

### Passkeys

- Up to 20 per account. The panel must answer on its own `https` address, and a passkey works only on the address where it was added.
- Adding one asks for a name and the current password, plus a code when two-factor is on. An account that already has a passkey and no authenticator app must be signed in with that passkey.
- It satisfies a two-factor requirement only in a session opened with it. Somebody who signed in with the password stays locked out until they sign out and sign in with the passkey.
- For API tokens, having a passkey on the panel's current address is enough.
- An instance admin removes a lost person's passkeys with **Remove passkeys** (`resetUserPasskeys`).

### When a team requires two-factor

Members without one resolve no permission there. In the panel they see **Two-factor authentication required**. Through the API every call for that team fails with `extensions.code` `TWO_FACTOR_REQUIRED`. On a Deplo that sells hosting, instance admins always need it.

### Devices

**Last seen** is accurate to about 15 minutes. Signing a device out ends its session at its next request.

### Preferences

| Setting | Where it is kept | Saved |
| --- | --- | --- |
| Light, Dark, Auto | This browser | At once |
| Language | The account, so on every device | With **Save** |

Languages: English, Italiano, Español, Deutsch, Français, Português (Brasil). Without a choice, the browser's language is used, then the default of the instance (**Settings -> Platform -> General**).

### Error strings

| Message | Cause |
| --- | --- |
| `Invalid code` | Wrong clock on the phone, or a code already expired |
| `Current password is incorrect` | The current one, not the new one |
| `Passkeys need this panel to be reachable at its own https address.` | The panel is opened by IP address or on `http` |
| `Sign in with your passkey first. Adding a second factor needs the one you already have.` | The session was opened with the password |
| `Too many attempts. Try again in {seconds}s.` | 8 wrong tries in a minute, or 32 in an hour, on one account |
