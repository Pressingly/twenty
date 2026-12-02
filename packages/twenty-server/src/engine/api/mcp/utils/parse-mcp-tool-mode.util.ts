import { type McpToolMode } from 'src/engine/api/mcp/types/mcp-tool-mode.type';

// Moneta fork: meta stays the default so clients written for learn_tools + execute_tool keep working; generic is opt-in
export const parseMcpToolMode = (mode: string | undefined): McpToolMode =>
  mode === 'direct' || mode === 'generic' ? mode : 'meta';
