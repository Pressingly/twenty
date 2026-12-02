# Moneta fork changelog

Changes the Pressingly fork carries on top of upstream twentyhq/twenty, per release tag.
Sections: Added, Changed, Fixed, Behaviour changes (anything an MCP client, gateway or operator must act on).

## Unreleased

### Behaviour changes

- `/mcp` without a `mode` parameter serves `mode=meta` again (FOSS-871). Upstream twentyhq/twenty#30308 (in twenty/v2.65.1, on Moneta prod since v26.11.3) made `generic` the default. Generic lists the record tools (`find_records`, `upsert_records`, ...) plus the metadata and action tools, about 106 in all, and no longer lists `get_tool_catalog`, `learn_tools` or `execute_tool`. That broke clients written for `learn_tools` + `execute_tool`, including the Askii Twenty SOP.
- Reverse impact: clients that adopted the generic record tools on v26.11.3 now get `Unknown tool: find_records` on plain `/mcp`. They must reconnect (claude.ai connectors pick up the meta tools on reconnect or in a new conversation) or switch their URL to `/mcp?mode=generic`.
- The upstream docs and agent skills in this repo (`packages/twenty-docs/user-guide/ai/capabilities/mcp.mdx`, `packages/twenty-agent-skills/references/use-twenty-mcp/`) still describe upstream's generic default. They are left unchanged to keep upstream syncs conflict-free and are not shipped to Moneta users.
