### Who does what

- The provider installs Deplo, creates the account and sends the email. Deplo itself sends no email when it is installed, so it can neither resend it nor see it.
- The provider also owns the server, the invoice, the refund and the firewall in front of the server.
- Deplo runs on the customer's own server. The Deplo project has no access to it and cannot reset a password.

### The account

- The provider's installer created the owner account with a temporary password. At the first sign-in Deplo asks for a name (the handle comes from it and can be changed), a new password and a team name. The password needs 8 characters, a lowercase and an uppercase letter, a number and a special character: until then **Continue** cannot be pressed. Until that is done the account cannot do anything else.
- Afterwards the temporary password does not work any more.
- Some providers pass the server's root password as the temporary one. If the email gives no other, try that.
- `Invalid email or password`: check for a space at the start or the end of a pasted password, and that the login is the one of Deplo.
- `Too many attempts. Try again in ...`: wait the time it says.
- Lost the password after the first sign-in: see [Sign-in and access](/troubleshooting/sign-in-and-access).

### The address

- Without a domain the address is `deplo-` plus the IP of the server in hex, on `deplo.site`. `203.0.113.10` is `https://deplo-cb00710a.deplo.site`. From the IP of the server you can work it out if the email is lost.
- With a domain chosen by the provider or the customer, the domain must point to the IP of the server. The `deplo.site` address works meanwhile.
- No answer: the install has not ended, the server is off, or the ports 80 and 443 are closed in the provider's firewall.
- A warning about the certificate right after the install: the real one is still on its way. If it stays, see [Domains and HTTPS](/guides/networking/domains-and-https).

### No Deplo on the server

The order went out without it. Installing it from the provider's panel usually reinstalls the whole server and deletes its data: ask about a backup first. The install command of [Install Deplo](/getting-started/install) does not reinstall the server. On a server where Deplo was installed by hand there is no email either: the installer prints a setup link, and running it again prints it again.
