# API reference generator

The GraphQL pages under `content/docs/api-reference/` (every domain page plus `types/`) are generated. So are the subscription table in `conventions.mdx` and the tool tables in `mcp-tools.mdx`, between their `generated` markers. Do not edit them by hand; edit `pages.ts` and regenerate.

Inputs:

- `schema.graphql` - a verbatim copy of `lib/graphql/schema.graphql` in `DeploCloud/deplo`.
- `gates.json` - who may call each operation, read off the built schema with `dump-gates.ts`.
- `mcp-tools.json` - the MCP tools with the permission each one needs, read off the catalog with `dump-mcp-tools.ts`.
- `pages.ts` - which operation goes on which page, the prose around it, and the example values.

Regenerate after a schema change:

```bash
# 1. In the deplo checkout, refresh the three inputs
cd ../deplo
cp lib/graphql/schema.graphql ../deplo-docs/scripts/api-reference/schema.graphql
NODE_TEST_CONTEXT=1 node --require ./lib/test/server-only-shim.cjs --import tsx \
  ../deplo-docs/scripts/api-reference/dump-gates.ts > ../deplo-docs/scripts/api-reference/gates.json
NODE_TEST_CONTEXT=1 node --require ./lib/test/server-only-shim.cjs --import tsx \
  ../deplo-docs/scripts/api-reference/dump-mcp-tools.ts > ../deplo-docs/scripts/api-reference/mcp-tools.json

# 2. Back here, regenerate
cd ../deplo-docs
bun scripts/api-reference/generate.ts
```

The generator fails if an operation in the schema is on no page, or on two, or if an MCP tool belongs to a group that `TOOL_SECTIONS` does not have. Add it to `pages.ts` and run again. The two `dump-*.ts` scripts import `@/lib/...` from the deplo checkout they are run in, which is why step 1 runs from there. Run them on the released version, not on `main`: the docs describe the release.
