# Moneta fork changelog

Changes the Pressingly fork carries on top of upstream twentyhq/twenty, per release tag.
Sections: Added, Changed, Fixed, Behaviour changes (anything an MCP client, gateway or operator must act on).

## Unreleased

### Behaviour changes

- Upstream sync to twenty/v2.74.0 (FOSS-1009). Meta mode on plain `/mcp` stays the default, but its tool list changes from `execute_tool, get_tool_catalog, learn_tools, list_object_metadata_names, list_skills, load_skills, search_help_center` to `execute_tool, get_tool_catalog, get_workspace_schema, learn_tools, list_skills, load_skills, search_help_center, search_records`. Calling `list_object_metadata_names` directly returns `Unknown tool`; through `execute_tool` or `learn_tools` it still resolves to `get_workspace_schema`.
- About 30 metadata, view, workflow and campaign tools are renamed upstream (for example `get_views` to `list_views`, `create_complete_workflow` to `save_workflow`, `create_object_metadata` to `create_objects` with an array argument). Old names still resolve through `execute_tool` and `learn_tools`; upstream drops the aliases one release later.
- `list_skills` returns `{ skills: [{ id, name, label, description, isActive }] }` instead of `{ skillNames }`, with an optional `includeInactive` input.
- Annotations follow upstream's `getMcpToolAnnotations`: in direct and generic modes only non-read-only tools that really delete are `destructiveHint: true` (FOSS-594's every-write-destructive rule no longer applies there). Meta `execute_tool` stays destructive and open-world.
- Formula fields are generally available upstream, with no `IS_FORMULA_FIELD_ENABLED` flag; stored formulas need the worker running.

### Fixed

- SMB activation now runs upstream's channel and inbox role-wide revokes, so a Member can no longer read other users' AI chats, messages or calendar records on a freshly bootstrapped tenant.
- SSO provisioning refuses sign-in while SMB activation is unfinished, and the default role is written together with ACTIVE, so a half-built workspace can't be claimed as Admin.

- `/mcp` without a `mode` parameter serves `mode=meta` again (FOSS-871). Upstream twentyhq/twenty#30308 (in twenty/v2.65.1, on Moneta prod since v26.11.3) made `generic` the default. Generic lists the record tools (`find_records`, `upsert_records`, ...) plus the metadata and action tools, about 106 in all, and no longer lists `get_tool_catalog`, `learn_tools` or `execute_tool`. That broke clients written for `learn_tools` + `execute_tool`, including the Askii Twenty SOP.
- Reverse impact: clients that adopted the generic record tools on v26.11.3 now get `Unknown tool: find_records` on plain `/mcp`. They must reconnect (claude.ai connectors pick up the meta tools on reconnect or in a new conversation) or switch their URL to `/mcp?mode=generic`.
- The upstream docs and agent skills in this repo (`packages/twenty-docs/user-guide/ai/capabilities/mcp.mdx`, `packages/twenty-agent-skills/references/use-twenty-mcp/`) still describe upstream's generic default. They are left unchanged to keep upstream syncs conflict-free and are not shipped to Moneta users.
