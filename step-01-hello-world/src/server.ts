import { McpServer } from "@modelcontextprotocol/server";
import { registerTools } from "./tools.ts";

// The factory: builds a new MCP server for every request, so two requests can
// never share anything.
export function createServer(): McpServer {
	const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });
	registerTools(server);
	return server;
}
