### What the link does

- `https://deplo.build/deploy` sends the visitor to the new-app wizard of their own Deplo.
- Deplo copies the project into a **new** repository in the Git account they pick, then deploys it from there. Every push to the copy deploys again. The original is never changed, and later changes to it do not reach the copy.
- Nothing is created until they click **Deploy**.

### Link rules

- Exactly one of `repo=` or `compose=`.
- Public repositories on `github.com` and `gitlab.com` only. GitLab links look like `https://gitlab.com/acme/app/-/blob/main/compose.yml`.
- `repo=` may end in `/tree/<branch or tag>`. `compose=` must be the address of the file, `/blob/<branch or tag>/<path>`.
- The branch or tag is one path segment: `feature/login` does not work.
- Without a branch, the default one is used.

### Limits

5,000 files, 150 MiB unpacked and 50 MiB compressed.

### What the visitor needs

- **Create apps** in the team, and a connected GitHub, GitLab, Bitbucket or Gitea account as destination. Without one: `Connect GitHub, GitLab, Bitbucket or Gitea`. See [Connect your Git host](/guides/deploy/from-git#connect-your-git-host).
- For a personal GitHub account, **Sign in with GitHub** once, as that same account. An organization does not need it.
- The new repository is private unless they turn the lock off.
- **Recreate GitHub App** appears when the team's GitHub App was created before this button existed. The apps that use the old one move to the new one.

### Variables

The link carries no variables. Document the ones your project needs in the README, or give them defaults in the Compose file. The visitor adds them under **Advanced -> Edit variables**.
