### Which way to pick

| The provider wants | Use | Key difference |
| --- | --- | --- |
| To hand over a whole server | The VPS template | `install.sh` with `--owner-email` and `--owner-password`. A standard Deplo, one for each customer, and the provider keeps no access to it |
| To sell apps or resources on its own servers | `install.sh --hosting` | One Deplo, one team for each order, the Origin extension, and a billing API |

- The two do not mix: the profile (`standard` or `hosting`) is written at the first start of a new install and never changes. An existing Deplo cannot become a hosting one.
- To know which one a Deplo is: **Settings -> Platform**, then click the version. The About window shows the profile.
- The selling features (Origin, billing API, IP pool, network logs, port 25 block) are in beta. The VPS template is not.

### License

- Deplo, its server agent and the Origin extension are under the GNU AGPL v3. The extension SDK is under the MIT license.
- The AGPL lets a provider install Deplo for customers without asking. A provider that changes the code and lets people use it over a network must offer them that changed source.
- Putting a brand on the panel in **Settings -> Platform -> Branding** is a setting, not a change of the code.

### Partner listing

The listing on deplo.build is a commercial agreement. Nothing in the product depends on it: do not tell a provider that it is needed to offer Deplo. For questions, the address is hello@deplo.build.
