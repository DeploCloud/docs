import { MCP_TOOLS } from "@/lib/mcp/tools/catalog";

const tools = MCP_TOOLS.map(({ name, title, group, requires, readOnly, destructive }) => ({
  name,
  title,
  group,
  requires,
  readOnly: !!readOnly,
  destructive: !!destructive,
}));
process.stdout.write(JSON.stringify(tools, null, 1) + "\n");
