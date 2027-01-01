import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

const PROTOCOL_VERSION = "2026-07-28";

interface ToolResult {
	isError?: boolean;
	content: { type: "text"; text: string }[];
	structuredContent?: unknown;
}

// Sends one tools/call message to the Worker, as an MCP client would.
async function callTool(name: string, args: Record<string, unknown>): Promise<ToolResult> {
	const response = await exports.default.fetch("https://example.com/mcp", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json, text/event-stream",
			"MCP-Protocol-Version": PROTOCOL_VERSION,
			"Mcp-Method": "tools/call",
			"Mcp-Name": name,
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id: 1,
			method: "tools/call",
			params: {
				name,
				arguments: args,
				// There is no handshake, so every request says who is calling.
				_meta: {
					"io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
					"io.modelcontextprotocol/clientInfo": { name: "step-02-test", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});
	const body = await response.json<{ result?: ToolResult; error?: { message: string } }>();
	if (!body.result) {
		throw new Error(`${name} gave no result: ${body.error?.message}`);
	}
	return body.result;
}

// Reads the data fields of an answer, and fails when there are none.
function readData<T>(result: ToolResult): T {
	expect(result.structuredContent).toBeDefined();
	return result.structuredContent as T;
}

async function createNote(customer: string, text: string, tag?: string): Promise<string> {
	return readData<{ id: string }>(await callTool("create_note", { customer, text, tag })).id;
}

it("creates a note and reads it back", async () => {
	const id = await createNote("Karachi Foods", "called Ali, wants a price list on Friday", "follow-up");

	const note = readData<Record<string, string>>(await callTool("get_note", { id }));

	expect(note).toMatchObject({
		id,
		customer: "Karachi Foods",
		text: "called Ali, wants a price list on Friday",
		tag: "follow-up",
	});
});

it("lists only the notes of one customer", async () => {
	const id = await createNote("Lahore Traders", "asked for a new invoice");
	await createNote("Multan Mart", "closed on Mondays");

	const { notes, total } = readData<{ notes: { id: string }[]; total: number }>(await callTool("list_notes", { customer: "lahore" }));

	expect(notes.map((note) => note.id)).toEqual([id]);
	expect(total).toBe(1);
});

it("asks for the customer when a note has none", async () => {
	const result = await callTool("create_note", { text: "no customer given" });

	expect(result.isError).toBe(true);
	expect(result.content[0]?.text).toContain("Ask the user which customer");
});

// A well-formed ID that no note has, and text that is no ID at all.
it.each(["3f2b8c1e-5a4d-4c6b-9e7f-1a2b3c4d5e6f", "note-99"])("points to list_notes for the wrong ID %s", async (id) => {
	for (const tool of ["get_note", "delete_note"]) {
		const result = await callTool(tool, { id });

		expect(result.isError).toBe(true);
		expect(result.content[0]?.text).toContain("Call list_notes");
	}
});

it("says so when no notes match, which is not an error", async () => {
	const result = await callTool("list_notes", { customer: "Nobody" });

	expect(result.isError).toBeFalsy();
	expect(result.content[0]?.text).toContain("No notes match");
	expect(readData(result)).toEqual({ notes: [], total: 0 });
});

it("deletes a note, so that it can't be read any more", async () => {
	const id = await createNote("Quetta Store", "a note to delete");

	const deleted = await callTool("delete_note", { id });
	expect(readData(deleted)).toEqual({ id, deleted: true });

	const result = await callTool("get_note", { id });
	expect(result.isError).toBe(true);
});

it("puts the right hints on every tool", async () => {
	const response = await exports.default.fetch("https://example.com/mcp", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json, text/event-stream",
			"MCP-Protocol-Version": PROTOCOL_VERSION,
			"Mcp-Method": "tools/list",
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id: 1,
			method: "tools/list",
			params: {
				_meta: {
					"io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
					"io.modelcontextprotocol/clientInfo": { name: "step-02-test", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});
	const { result } = await response.json<{ result: { tools: { name: string; annotations?: object }[] } }>();
	const hints = Object.fromEntries(result.tools.map((tool) => [tool.name, tool.annotations]));

	expect(hints).toMatchObject({
		list_notes: { readOnlyHint: true },
		get_note: { readOnlyHint: true },
		create_note: { destructiveHint: false },
		delete_note: { destructiveHint: true },
	});
});
