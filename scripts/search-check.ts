// Ctrl+K regression check: `bun dev`, then `bun scripts/search-check.ts [base-url]`.
// Each query lists acceptable targets; one must be in the top 3 pages, and a #section among its rows.
type Result = { type: string; url: string };

const BASE = process.argv[2] ?? "http://localhost:3000";

const CASES: [string, ...string[]][] = [
  ["reset password", "/operations/recovery#reset-a-password", "/operations/instance-administration#suspend-reset-or-delete-a-user"],
  ["how do i reset my password", "/operations/recovery#reset-a-password", "/operations/instance-administration#suspend-reset-or-delete-a-user"],
  ["change password", "/guides/team/account-security#change-your-password"],
  ["forgot password", "/troubleshooting/sign-in-and-access#you-cannot-sign-in", "/operations/recovery#reset-a-password"],
  ["two factor", "/guides/team/account-security#two-factor-authentication"],
  ["2fa", "/guides/team/account-security#two-factor-authentication"],
  ["passkey", "/guides/team/account-security#passkeys"],
  ["passw", "/guides/team/account-security#change-your-password"],
  ["custom domain", "/getting-started/add-a-domain", "/guides/networking/domains-and-https"],
  ["add a domain", "/getting-started/add-a-domain"],
  ["ssl certificate", "/guides/networking/domains-and-https#certificates", "/operations/panel-address-and-certificates#add-a-certificate"],
  ["environment variables", "/guides/configure/environment-variables"],
  ["env vars", "/guides/configure/environment-variables"],
  ["shared variables", "/guides/configure/environment-variables#share-a-variable-with-several-apps"],
  ["rollback", "/guides/configure/rollbacks"],
  ["backup", "/guides/data/backups-and-restore"],
  ["restore a backup", "/guides/data/backups-and-restore#restore"],
  ["s3", "/guides/data/backups-and-restore"],
  ["cron job", "/guides/configure/cron-jobs"],
  ["logs", "/guides/observability/logs"],
  ["add a server", "/operations/servers/add-a-server"],
  ["extension", "/guides/integrations/extensions"],
  ["build an extension", "/guides/integrations/build-an-extension"],
  ["whmcs", "/hosting-providers/billing"],
  ["abuse report", "/hosting-providers/ip-addresses#answer-an-abuse-report"],
  ["port 25", "/hosting-providers/server-security#open-port-25-for-a-customer"],
  ["server offline", "/troubleshooting/servers-and-agents#a-server-is-offline"],
  ["reinstall server agent", "/troubleshooting/servers-and-agents#a-server-agent-needs-to-be-reinstalled"],
  ["install", "/getting-started/install"],
  ["uninstall", "/operations/remove-a-server-or-uninstall", "/reference/installers#uninstall"],
  ["update deplo", "/operations/update"],
  ["upgrade", "/operations/update"],
  ["update stop", "/operations/update", "/troubleshooting/servers-and-agents#update-offers-an-older-version"],
  ["update offers an older version", "/troubleshooting/servers-and-agents#update-offers-an-older-version"],
  ["update an app store app", "/guides/deploy/app-store"],
  ["app store update failed", "/troubleshooting/deploys-and-builds#compose-and-the-app-store"],
  ["update rolled back", "/operations/update#if-an-update-did-not-take"],
  ["server left behind", "/troubleshooting/servers-and-agents#a-server-was-left-behind"],
  ["hasn't connected to deplo yet", "/troubleshooting/servers-and-agents#a-server-hasnt-connected-to-deplo-yet"],
  ["can't reach deplo", "/troubleshooting/servers-and-agents#a-server-hasnt-connected-to-deplo-yet"],
  ["docker compose", "/guides/deploy/compose"],
  ["dockerfile", "/guides/configure/build-settings#build-methods"],
  ["github", "/guides/deploy/from-git#connect-your-git-host"],
  ["pull request preview", "/guides/networking/pull-request-previews"],
  ["api token", "/guides/integrations/api-tokens"],
  ["reroll token", "/guides/integrations/api-tokens#reroll-a-token"],
  ["mcp", "/guides/integrations/mcp-server"],
  ["deploy hook", "/guides/configure/automatic-deployments#deploy-from-ci-with-a-deploy-hook"],
  ["auto deploy", "/guides/configure/automatic-deployments"],
  ["publish port", "/guides/networking/published-ports#publish-a-port"],
  ["volume", "/guides/configure/storage"],
  ["no space left on device", "/troubleshooting/deploys-and-builds#no-space-left-on-device"],
  ["why is my build failing", "/troubleshooting/deploys-and-builds#the-build-fails"],
  ["migrate from coolify", "/migrations/move-from-coolify"],
  ["health check", "/guides/configure/health-checks"],
  ["automatic restart", "/guides/configure/health-checks#automatic-restarts"],
  ["replicas", "/guides/configure/resources-and-replicas#run-several-replicas"],
  ["memory limit", "/guides/configure/resources-and-replicas#set-a-memory-and-cpu-limit"],
  ["owner locked out", "/troubleshooting/sign-in-and-access#you-are-the-owner-and-locked-out"],
  ["recover owner", "/operations/recovery#restore-ownership-or-access"],
  ["private registry", "/guides/deploy/docker-image#private-images"],
  ["manage_mcp", "/reference/capabilities#integrations--api"],
  ["docker cleanup", "/operations/servers/cleanup"],
  ["telemetry", "/operations/anonymous-usage-statistics"],
  ["branding", "/operations/branding"],
  ["white label", "/operations/branding"],
  ["custom logo", "/operations/branding#put-your-brand-on-the-panel"],
  ["wildcard domain", "/guides/networking/domains-and-https#app-addresses-on-your-own-domain"],
  ["cannot resolve host", "/troubleshooting/deploys-and-builds#cannot-resolve-host"],
  ["certificate warning", "/troubleshooting/domains-and-tls#the-browser-shows-a-certificate-warning"],
  ["deploy", "/guides/deploy", "/getting-started/first-app"],
];

let failed = 0;
for (const [query, ...targets] of CASES) {
  const results: Result[] = await (await fetch(`${BASE}/api/search?tag=docs&query=${encodeURIComponent(query)}`)).json();
  const pages: { url: string; rows: string[] }[] = [];
  for (const result of results) {
    if (result.type === "page") pages.push({ url: result.url, rows: [] });
    else pages.at(-1)?.rows.push(result.url);
  }
  const pass = targets.some((target) => {
    const page = pages.slice(0, 3).find((p) => p.url === target.split("#")[0]);
    return page && (!target.includes("#") || page.rows.includes(target));
  });
  if (!pass) {
    failed++;
    console.log(`FAIL ${query.padEnd(28)} top: ${pages.slice(0, 3).map((p) => p.url).join("  ")}`);
  }
}
console.log(`${CASES.length - failed}/${CASES.length} queries find their page`);
process.exit(failed ? 1 : 0);
