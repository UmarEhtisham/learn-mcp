import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { createNote, deleteNote, getNote, listNotes } from "./notes.ts";

// Field rules that more than one tool uses.
const noteId = z
	.uuid({ error: "This is not a note ID. Call list_notes to find the right ID." })
	.describe("The note's ID, as returned by list_notes or create_note");
const tag = z.string().trim().min(1).max(30);

// The shape of one full note in structuredContent.
const noteOutput = z.object({
	id: z.string(),
	customer: z.string(),
	text: z.string(),
	tag: z.string().optional(),
	created_at: z.string(),
});

const CUSTOMER_MISSING = "The customer's name is missing. Ask the user which customer the note is about.";

// The model reads this error, so it says what failed and what to do next.
function noteNotFound(id: string) {
	return {
		isError: true,
		content: [
			{
				type: "text" as const,
				text: `No note with the ID ${id} exists. Call list_notes to see the IDs that exist.`,
			},
		],
	};
}

export function registerTools(server: McpServer): void {
	server.registerTool(
		"create_note",
		{
			title: "Create a note",
			description:
				"Write down what a customer said or wants, after a call or a visit, in Stockroom's customer notes. Returns the new note with its ID. Use it when the user asks to save, add or write down a note. It can't change a note that already exists.",
			inputSchema: z.object({
				customer: z
					.string({ error: CUSTOMER_MISSING })
					.trim()
					.min(1, { error: CUSTOMER_MISSING })
					.max(100)
					.describe("The customer that the note is about, for example Karachi Foods"),
				text: z
					.string()
					.trim()
					.min(1)
					.max(1000)
					.describe("The note itself, for example: called Ali, wants a price list on Friday"),
				tag: tag.optional().describe("A short label, for example follow-up. Leave it out if the user gives none."),
			}),
			outputSchema: noteOutput,
			annotations: { destructiveHint: false },
		},
		async (input) => {
			const note = await createNote(input);
			return {
				content: [{ type: "text", text: `Saved the note about ${note.customer}. Its ID is ${note.id}.` }],
				structuredContent: { ...note },
			};
		},
	);

	server.registerTool(
		"list_notes",
		{
			title: "List notes",
			description:
				"List saved notes in short form: ID, customer, tag, date and the first words. Use it to find notes, for example all notes about one customer, or to find a note's ID. It doesn't return the full text: use get_note for that.",
			inputSchema: z.object({
				customer: z
					.string()
					.trim()
					.min(1)
					.max(100)
					.optional()
					.describe("Only notes about this customer. A part of the name is enough."),
				tag: tag.optional().describe("Only notes with this tag"),
				order: z.enum(["newest", "oldest"]).default("newest").describe("Which notes come first"),
				limit: z.number().int().min(1).max(50).default(20).describe("The most notes to return"),
			}),
			outputSchema: z.object({
				notes: z.array(
					z.object({
						id: z.string(),
						customer: z.string(),
						tag: z.string().optional(),
						created_at: z.string(),
						preview: z.string(),
					}),
				),
				total: z.number().int(),
			}),
			annotations: { readOnlyHint: true },
		},
		async (filter) => {
			const { notes, total } = await listNotes(filter);
			if (total === 0) {
				return {
					content: [{ type: "text", text: "No notes match. Try again without the customer or tag filter." }],
					structuredContent: { notes, total },
				};
			}
			// Some apps show the model only the text, so it has the IDs too.
			const lines = notes.map((note) => `- ${note.customer}: ${note.preview} (ID ${note.id})`);
			return {
				content: [{ type: "text", text: [`Showing ${notes.length} of ${total} notes.`, ...lines].join("\n") }],
				structuredContent: { notes, total },
			};
		},
	);

	server.registerTool(
		"get_note",
		{
			title: "Get one note",
			description:
				"Return one full note by its ID. Use it when the user wants to read a whole note. Don't use it to search or to show many notes: use list_notes for that, also when you don't have the ID.",
			inputSchema: z.object({ id: noteId }),
			annotations: { readOnlyHint: true },
			outputSchema: noteOutput,
		},
		async ({ id }) => {
			const note = await getNote(id);
			if (note === null) {
				return noteNotFound(id);
			}
			return {
				content: [{ type: "text", text: `${note.customer}, ${note.created_at}: ${note.text}` }],
				structuredContent: { ...note },
			};
		},
	);

	server.registerTool(
		"delete_note",
		{
			title: "Delete a note",
			description:
				"Delete a note by ID. Use it when the user wants to remove a note. The note is gone for good: it can't be brought back.",
			inputSchema: z.object({ id: noteId }),
			annotations: { destructiveHint: true },
			outputSchema: z.object({ id: z.string(), deleted: z.boolean() }),
		},
		async ({ id }) => {
			const deleted = await deleteNote(id);
			if (deleted) {
				return {
					content: [{ type: "text", text: `Note ${id} deleted successfully.` }],
					structuredContent: { id, deleted },
				};
			} else {
				return noteNotFound(id);
			}
		},
	);
}
