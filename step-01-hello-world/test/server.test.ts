import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

const PROTOCOL_VERSION = "2026-07-28";

interface GreetResponse {
	id: number;
	result: { structuredContent: { greeting: string } };
}

// Sends one tools/call message to the Worker, as an MCP client would.
async function callGreet(id: number, name: string): Promise<GreetResponse> {
	const response = await exports.default.fetch("https://example.com/mcp", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json, text/event-stream",
			"MCP-Protocol-Version": PROTOCOL_VERSION,
			"Mcp-Method": "tools/call",
			"Mcp-Name": "greet",
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: {
				name: "greet",
				arguments: { name },
				// There is no handshake, so every request says who is calling.
				_meta: {
					"io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
					"io.modelcontextprotocol/clientInfo": { name: "step-01-test", version: "1.0.0" },
					"io.modelcontextprotocol/clientCapabilities": {},
				},
			},
		}),
	});
	expect(response.status).toBe(200);
	return response.json<GreetResponse>();
}

it("gives each of 20 concurrent greet calls its own name", async () => {
	const names = Array.from({ length: 20 }, (_, i) => `Person-${i + 1}`);

	// Promise.all starts all 20 calls without waiting for one to finish first.
	const responses = await Promise.all(names.map((name, i) => callGreet(i, name)));

	expect(responses).toHaveLength(20);
	responses.forEach((response, i) => {
		expect(response.id).toBe(i);
		expect(response.result.structuredContent.greeting).toBe(`Hello, ${names[i]}! Welcome to Stockroom.`);
	});
});
