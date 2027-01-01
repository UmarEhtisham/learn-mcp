import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { listNotes } from "./notes.ts";

// BAD ON PURPOSE: list_notes with a vague name, no description and a loose
// input. server.ts never registers it. See comparison.md for what is wrong.
export function registerBadTool(server: McpServer): void {
	server.registerTool("data", { inputSchema: z.object({ q: z.unknown() }) }, async ({ q }) => {
		const result = await listNotes({ customer: String(q), order: "newest", limit: 50 });
		return { content: [{ type: "text", text: JSON.stringify(result) }] };
	});
}
