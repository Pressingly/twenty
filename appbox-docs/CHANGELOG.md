# Moneta fork changelog

Changes the Pressingly fork carries on top of upstream twentyhq/twenty, per release tag.
Sections: Added, Changed, Fixed, Behaviour changes (anything an MCP client, gateway or operator must act on).

## Unreleased

### Behaviour changes

- `/mcp` defaults to `mode=meta` again. Upstream twentyhq/twenty#30308 (in twenty/v2.65.1, shipped to Moneta prod in v26.11.3) made `generic` the default, which replaced the 7 meta tools (`get_tool_catalog`, `learn_tools`, `execute_tool`, `load_skills`, `list_skills`, `list_object_metadata_names`, `search_help_center`) with about 106 direct tools and broke clients written for `learn_tools` + `execute_tool`, including the Askii Twenty SOP. `?mode=generic` keeps upstream's surface for clients that opt in.
