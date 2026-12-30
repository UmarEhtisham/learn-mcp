import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

export function registerTools(server: McpServer): void {
	server.registerTool(
		"greet",
		{
			title: "Greet a person",
			description:
				"Return a friendly greeting for one person. Use it when the user asks to greet, welcome or say hello to someone by name.",
			inputSchema: z.object({
				name: z.string().trim().min(1).max(100).describe("The name of the person to greet, for example Sara"),
			}),
			outputSchema: z.object({ greeting: z.string() }),
			annotations: { readOnlyHint: true },
		},
		async ({ name }) => {
			const greeting = `Hello, ${name}! Welcome to Stockroom.`;
			return {
				content: [{ type: "text", text: greeting }],
				structuredContent: { greeting },
			};
		},
	);

	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description:
				"Return the current date and time in one time zone. Use it when the user asks what time or date it is, in general or in a place. For a place, pass the IANA time zone that covers it.",
			inputSchema: z.object({
				timezone: z
					.string()
					.max(64)
					.optional()
					.describe("An IANA time zone name, for example Asia/Karachi. Leave it out to get the time in UTC."),
			}),
			outputSchema: z.object({ timezone: z.string(), time: z.string() }),
			annotations: { readOnlyHint: true },
		},
		async ({ timezone = "UTC" }) => {
			try {
				const time = new Intl.DateTimeFormat("en-GB", {
					dateStyle: "full",
					timeStyle: "long",
					timeZone: timezone,
				}).format(new Date());
				return {
					content: [{ type: "text", text: `${time} (${timezone})` }],
					structuredContent: { timezone, time },
				};
			} catch {
				// An unknown zone makes Intl throw. The message tells the model how to
				// correct itself and call the tool again.
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `Unknown time zone '${timezone}'. Use an IANA name such as Asia/Karachi, or leave timezone out for UTC.`,
						},
					],
				};
			}
		},
	);
}
