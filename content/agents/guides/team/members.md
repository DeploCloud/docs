### Tools

| Task | MCP | GraphQL | Permission |
| --- | --- | --- | --- |
| List members | `list_members` | `members` | **View the team** (`view`) |
| Add somebody with an account | `add_member` | `addExistingMember` | **Manage members** (`manage_members`) |
| Change role or permissions | `update_member` | `updateMember`, `setMemberAccess` | `manage_members` |
| Remove | `remove_member` | `removeMember` | `manage_members` |
| Invite somebody new | none | `mintRegistrationLink`, `registrationLinks`, `revokeRegistrationLink` | Instance admin |
| Transfer the team | none | `transferTeamOwnership` | The primary owner, signed in to the panel |

`add_member` takes a `userId` and either a `roleId` from `list_roles` or a list of `capabilities`. Giving `capabilities` makes a custom set for that one person: the row then reads **More than role** or **Less than role**.

### Registration links

- Single use, 24 hours. Unused ones wait in **Settings -> Users -> Pending registration links**, where they can be copied again or revoked.
- The new person joins as Member or Viewer, never Owner, in teams the admin belongs to, or gets a team of their own.
- No email is sent. The link is a credential: give it to the user, never put it in a public place.

### Rules the API enforces

- You give only permissions you hold yourself.
- Only an owner adds, changes or removes another owner.
- Nobody changes or removes the primary owner, an instance admin included. Nobody changes or removes themselves.
- The team always keeps one person who can manage members, one for roles and one for the team.
- Teams are separate: adding somebody here gives nothing in another team.

### Removing somebody

- It applies at once: their API tokens and AI agents stop acting in this team, their browser alerts end, and their folder and project grants go.
- Folders they owned pass to the primary owner. Their account and their other teams stay.
- Ask the user before removing, and name the person. Afterwards check [Activity](/guides/team/activity#one-person) for what they did recently, and rotate the secrets they could read.

### Transferring a team

- The panel asks for the owner's password, a two-factor code when it is on, and the new owner's username. It is in **Settings -> General -> Danger zone**, and on the other person's page under **Advanced**.
- The new owner gets the Owner role. The old one stays an owner, and cannot take the team back.
- If the primary owner's account is deleted, the team passes to the owner who has been there longest, else to another member.
- It never works with an API token: it needs the panel.

### Error strings

| Message | Cause |
| --- | --- |
| `You can only assign a role whose permissions you hold yourself - {role} grants more than you do` | The role is wider than the caller's |
| `That user is already a member of this team` | Use `update_member` |
| `Only an owner can add another owner` | The caller is not an owner |
| `The team must keep at least one member who can manage members` | The change would leave nobody with it. Also for roles and the team |
| `You can't change your own role or permissions` | Another admin must do it |
| `A new user can only join a team as a member or viewer` | A link cannot give Owner |
| `This link has expired. Create a new one.` | Older than 24 hours |
