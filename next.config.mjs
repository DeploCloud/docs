import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// deplo.build reverse-proxies /docs/* to this app, set NEXT_BASE_PATH=/docs
// for that deployment. Left unset, the app serves from the root as usual.
const basePath = process.env.NEXT_BASE_PATH || "";

const moved = [
  ["/getting-started/search", "/getting-started/first-app"],
  ["/getting-started/add-a-domain", "/guides/networking/domains-and-https"],
  ["/concepts/how-deplo-works", "/operations/servers/add-a-server"],
  ["/reference/glossary", "/"],
  ["/troubleshooting/domains-and-tls", "/guides/networking/domains-and-https"],
  ["/troubleshooting/databases-and-backups", "/guides/data/databases"],
  ["/troubleshooting/extensions-and-hosting", "/guides/integrations/extensions"],
  ["/guides/integrations/build-an-extension", "/guides/integrations/extensions"],
  ["/api-reference/mcp", "/api-reference/mcp-tools"],
  ["/api-reference/docker-cleanup", "/api-reference/servers#docker-cleanup"],
  ["/api-reference/registries", "/api-reference/git#container-registries"],
  ["/api-reference/activity", "/api-reference/teams#activity"],
];

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  ...(basePath ? { basePath } : {}),
  // Client components read it too (lib/base-path.ts): without this it is empty in the browser.
  env: { NEXT_BASE_PATH: basePath },
  // No CSP yet: the analytics script and the fonts need a check on the deployed site first.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      // :path* doesn't cleanly match the empty (root page) case when glued
      // directly to a literal suffix, so the root gets its own explicit rule
      { source: "/index.mdx", destination: "/llms.mdx" },
      { source: "/:path*.mdx", destination: "/llms.mdx/:path*" },
    ];
  },
  // 2026-08: guides/ and api-reference/ were split into subcategories. All
  // permanent: a 307 leaves the old url in the index and passes it nothing.
  async redirects() {
    return [
      { source: "/guides/deploy-from-git", destination: "/guides/deploy/from-git", permanent: true },
      { source: "/guides/deploy-a-docker-image", destination: "/guides/deploy/docker-image", permanent: true },
      { source: "/guides/deploy-from-a-template", destination: "/guides/deploy/app-store", permanent: true },
      { source: "/guides/upload-your-code", destination: "/guides/deploy/upload-code", permanent: true },
      { source: "/guides/build-settings", destination: "/guides/configure/build-settings", permanent: true },
      { source: "/guides/automatic-deployments", destination: "/guides/configure/automatic-deployments", permanent: true },
      { source: "/guides/rollbacks", destination: "/guides/configure/rollbacks", permanent: true },
      { source: "/guides/domains-and-https", destination: "/guides/networking/domains-and-https", permanent: true },
      { source: "/guides/pull-request-previews", destination: "/guides/networking/pull-request-previews", permanent: true },
      { source: "/guides/environment-variables", destination: "/guides/configure/environment-variables", permanent: true },
      { source: "/guides/shared-variables", destination: "/guides/configure/environment-variables", permanent: true },
      { source: "/guides/databases", destination: "/guides/data/databases", permanent: true },
      { source: "/guides/backups-and-restore", destination: "/guides/data/backups-and-restore", permanent: true },
      { source: "/guides/persistent-storage", destination: "/guides/configure/storage", permanent: true },
      { source: "/guides/logs", destination: "/guides/observability/logs", permanent: true },
      { source: "/guides/monitoring", destination: "/guides/observability/monitoring", permanent: true },
      { source: "/guides/notifications-and-alerts", destination: "/guides/observability/notifications-and-alerts", permanent: true },
      { source: "/guides/console-and-files", destination: "/guides/observability/console", permanent: true },
      { source: "/guides/cron-jobs", destination: "/guides/configure/cron-jobs", permanent: true },
      { source: "/guides/teams-and-members", destination: "/guides/team/members", permanent: true },
      { source: "/guides/account-security", destination: "/guides/team/account-security", permanent: true },
      { source: "/guides/add-a-server", destination: "/operations/servers/add-a-server", permanent: true },
      { source: "/guides/server-settings", destination: "/operations/servers/settings", permanent: true },
      { source: "/guides/container-registries", destination: "/guides/deploy/docker-image", permanent: true },
      { source: "/api-reference/queries-and-mutations", destination: "/api-reference/apps", permanent: true },
      // 2026-09: api-reference regenerated from the schema, one page per domain.
      { source: "/api-reference/authorization", destination: "/api-reference/authentication", permanent: true },
      { source: "/api-reference/session-and-login", destination: "/api-reference/account", permanent: true },
      { source: "/api-reference/instance-admin-operations", destination: "/api-reference/instance", permanent: true },
      { source: "/api-reference/apps/deploying-and-rollbacks", destination: "/api-reference/deployments", permanent: true },
      { source: "/api-reference/apps/deploy-hook", destination: "/api-reference/rest", permanent: true },
      { source: "/api-reference/environment-variables/secret-variables", destination: "/api-reference/environment-variables", permanent: true },
      { source: "/api-reference/domains-and-tls", destination: "/api-reference/domains", permanent: true },
      // 2026-12: tunnels, the last experiment, left Experiments.
      { source: "/operations/experiments", destination: "/operations/cloudflare-tunnel", permanent: true },
      { source: "/api-reference/domains-and-tls/certificates", destination: "/api-reference/servers", permanent: true },
      { source: "/api-reference/projects-and-environments", destination: "/api-reference/folders-and-projects", permanent: true },
      { source: "/api-reference/databases/operations", destination: "/api-reference/databases", permanent: true },
      { source: "/api-reference/databases/console-and-logs", destination: "/api-reference/console-and-logs", permanent: true },
      { source: "/api-reference/servers/metrics", destination: "/api-reference/monitoring", permanent: true },
      { source: "/api-reference/teams-and-members", destination: "/api-reference/members-and-roles", permanent: true },
      { source: "/api-reference/teams-and-members/roles", destination: "/api-reference/members-and-roles", permanent: true },
      { source: "/api-reference/backup-destinations", destination: "/api-reference/backups", permanent: true },
      { source: "/api-reference/dokploy-import", destination: "/api-reference/migration", permanent: true },
      { source: "/api-reference/rest-and-mcp", destination: "/api-reference/mcp-tools", permanent: true },
      { source: "/advanced/mcp-server", destination: "/guides/integrations/mcp-server", permanent: true },
      // 2026-09: the migration pages became their own top-level section.
      { source: "/guides/what-migrates", destination: "/migrations", permanent: true },
      { source: "/guides/take-over-your-vps", destination: "/migrations", permanent: true },
      { source: "/guides/move-from-dokploy", destination: "/migrations/move-from-dokploy", permanent: true },
      { source: "/guides/move-from-coolify", destination: "/migrations/move-from-coolify", permanent: true },
      // 2026-09: the server pages moved under Operations.
      { source: "/guides/server/certificates", destination: "/operations/panel-address-and-certificates", permanent: true },
      { source: "/guides/server/add-a-server", destination: "/operations/servers/add-a-server", permanent: true },
      { source: "/guides/server/access", destination: "/operations/servers/settings", permanent: true },
      { source: "/operations/servers/access", destination: "/operations/servers/settings", permanent: true },
      { source: "/guides/server/cleanup", destination: "/operations/servers/cleanup", permanent: true },
      { source: "/guides/server/maintenance-and-advanced", destination: "/operations/servers/settings", permanent: true },
      { source: "/guides/server/container-registries", destination: "/guides/deploy/docker-image", permanent: true },
      { source: "/guides/server", destination: "/operations/servers/settings", permanent: true },
      // 2026-10: Upgrade became Update, the panel's own word.
      { source: "/operations/upgrade", destination: "/operations/update", permanent: true },
      // 2026-12: the manual was rewritten for users and regrouped by task.
      { source: "/guides/data/persistent-storage", destination: "/guides/configure/storage", permanent: true },
      { source: "/guides/search", destination: "/getting-started/first-app", permanent: true },
      { source: "/concepts/servers-and-the-agent", destination: "/operations/servers/add-a-server", permanent: true },
      { source: "/concepts/teams-and-capabilities", destination: "/guides/team/members", permanent: true },
      { source: "/concepts/what-happens-on-a-deploy", destination: "/guides/deploy", permanent: true },
      { source: "/advanced/network-isolation", destination: "/concepts/apps-projects-and-environments", permanent: true },
      { source: "/guides/git-providers", destination: "/guides/deploy/from-git", permanent: true },
      { source: "/guides/git-providers/github", destination: "/guides/deploy/from-git", permanent: true },
      { source: "/guides/git-providers/git-connections", destination: "/guides/deploy/from-git", permanent: true },
      { source: "/operations/servers/container-registries", destination: "/guides/deploy/docker-image", permanent: true },
      { source: "/advanced/compose-apps", destination: "/guides/deploy/compose", permanent: true },
      { source: "/guides/networking", destination: "/guides/networking/domains-and-https", permanent: true },
      { source: "/guides/networking/dns-cache", destination: "/reference/server-requirements", permanent: true },
      { source: "/advanced/published-ports", destination: "/guides/networking/published-ports", permanent: true },
      { source: "/guides/data", destination: "/guides/data/databases", permanent: true },
      { source: "/guides/observability", destination: "/guides/observability/logs", permanent: true },
      { source: "/guides/team", destination: "/guides/team/members", permanent: true },
      { source: "/guides/team/preferences", destination: "/guides/team/account-security", permanent: true },
      { source: "/guides/roles-and-permissions", destination: "/guides/team/members", permanent: true },
      { source: "/guides/roles-and-permissions/roles", destination: "/guides/team/members", permanent: true },
      { source: "/guides/roles-and-permissions/folder-shares", destination: "/guides/team/members", permanent: true },
      { source: "/guides/config", destination: "/guides/configure/environment-variables", permanent: true },
      { source: "/guides/config/environment-variables", destination: "/guides/configure/environment-variables", permanent: true },
      { source: "/guides/config/shared-variables", destination: "/guides/configure/environment-variables", permanent: true },
      { source: "/guides/releases", destination: "/guides/configure/build-settings", permanent: true },
      { source: "/guides/releases/build-settings", destination: "/guides/configure/build-settings", permanent: true },
      { source: "/guides/releases/automatic-deployments", destination: "/guides/configure/automatic-deployments", permanent: true },
      { source: "/guides/releases/rollbacks", destination: "/guides/configure/rollbacks", permanent: true },
      { source: "/guides/observability/health-checks", destination: "/guides/configure/health-checks", permanent: true },
      { source: "/guides/observability/cron-jobs", destination: "/guides/configure/cron-jobs", permanent: true },
      { source: "/advanced/resource-limits", destination: "/guides/configure/resources-and-replicas", permanent: true },
      { source: "/advanced/replicas", destination: "/guides/configure/resources-and-replicas", permanent: true },
      { source: "/guides/team/transfers", destination: "/guides/configure/move", permanent: true },
      { source: "/operations/verify-a-release", destination: "/operations/update", permanent: true },
      { source: "/operations/disaster-recovery", destination: "/operations/recovery", permanent: true },
      { source: "/operations/break-glass-recovery", destination: "/operations/recovery", permanent: true },
      { source: "/advanced/custom-certificates", destination: "/operations/panel-address-and-certificates", permanent: true },
      { source: "/operations/servers", destination: "/operations/servers/settings", permanent: true },
      { source: "/operations/servers/maintenance-and-advanced", destination: "/operations/servers/settings", permanent: true },
      { source: "/advanced/server-roles", destination: "/operations/servers/add-a-server", permanent: true },
      { source: "/advanced/build-servers", destination: "/operations/servers/build-servers", permanent: true },
      { source: "/operations/move-deplo", destination: "/migrations/move-from-another-deplo", permanent: true },
      { source: "/guides/hosting-providers", destination: "/hosting-providers", permanent: true },
      { source: "/guides/hosting-providers/vps-template", destination: "/hosting-providers/vps-template", permanent: true },
      { source: "/guides/mcp-server", destination: "/guides/integrations/mcp-server", permanent: true },
      { source: "/advanced/api-tokens-and-oauth", destination: "/guides/integrations/api-tokens", permanent: true },
      { source: "/reference/mcp-tools", destination: "/api-reference/mcp-tools", permanent: true },
      { source: "/reference/installers/install", destination: "/reference/installers", permanent: true },
      { source: "/reference/installers/install-agent", destination: "/reference/installers", permanent: true },
      { source: "/reference/installers/uninstall", destination: "/reference/installers", permanent: true },
      { source: "/reference/environment-variables", destination: "/reference/installers", permanent: true },
      { source: "/reference/ports-networks-and-files", destination: "/reference/server-requirements", permanent: true },
      { source: "/reference/supported-operating-systems", destination: "/reference/server-requirements", permanent: true },
      { source: "/advanced/host-access-and-privileges", destination: "/reference/capabilities", permanent: true },
      // Installers up to 1.0.0-rc.4 link here.
      { source: "/hosting/server-security", destination: "/hosting-providers/server-security", permanent: true },
      // 2027-01: pages that only explained, or repeated another, folded into the guide that answers them.
      ...moved.flatMap(([from, to]) => [
        { source: from, destination: to, permanent: true },
        { source: `/:lang(it|es|de|fr|pt-br)${from}`, destination: `/:lang${to === "/" ? "" : to}`, permanent: true },
      ]),
      // 2026-12: Templates became the App Store, the panel's own word.
      { source: "/guides/deploy/from-template", destination: "/guides/deploy/app-store", permanent: true },
    ];
  },
};

export default withMDX(config);
