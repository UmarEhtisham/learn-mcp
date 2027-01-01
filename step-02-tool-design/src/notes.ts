import { env } from "cloudflare:workers";

// The only file that talks to Workers KV. Every copy of the Worker reads the
// same store, so a note saved by one copy can be found by another.

export interface Note {
	id: string;
	customer: string;
	text: string;
	tag?: string;
	created_at: string;
}

// KV keeps a small "metadata" object beside each key and returns it with a list
// of keys. So list_notes needs no extra read for each note.
interface NoteMetadata {
	customer: string;
	tag?: string;
	created_at: string;
	preview: string;
}

export interface NoteSummary extends NoteMetadata {
	id: string;
}

const PREFIX = "note:";
// Metadata may hold 1,024 bytes at most, so a preview stays short.
const PREVIEW_LENGTH = 80;

export async function createNote(input: { customer: string; text: string; tag?: string }): Promise<Note> {
	const note: Note = { id: crypto.randomUUID(), ...input, created_at: new Date().toISOString() };
	const metadata: NoteMetadata = {
		customer: note.customer,
		tag: note.tag,
		created_at: note.created_at,
		preview: note.text.slice(0, PREVIEW_LENGTH),
	};
	await env.NOTES.put(PREFIX + note.id, JSON.stringify(note), { metadata });
	return note;
}

// Returns null when no note has this ID.
export function getNote(id: string): Promise<Note | null> {
	return env.NOTES.get<Note>(PREFIX + id, "json");
}

// Returns false when there was no note to delete.
export async function deleteNote(id: string): Promise<boolean> {
	// KV's own delete says nothing about a missing key, so look first.
	if ((await getNote(id)) === null) {
		return false;
	}
	await env.NOTES.delete(PREFIX + id);
	return true;
}

export async function listNotes(filter: {
	customer?: string;
	tag?: string;
	order: "newest" | "oldest";
	limit: number;
}): Promise<{ notes: NoteSummary[]; total: number }> {
	const found: NoteSummary[] = [];
	let cursor: string | undefined;

	// KV returns at most 1,000 keys at a time, and a cursor when there are more.
	do {
		const page = await env.NOTES.list<NoteMetadata>({ prefix: PREFIX, cursor });
		for (const { name, metadata } of page.keys) {
			if (metadata && matches(metadata, filter)) {
				found.push({ id: name.slice(PREFIX.length), ...metadata });
			}
		}
		cursor = page.list_complete ? undefined : page.cursor;
	} while (cursor);

	found.sort((a, b) => a.created_at.localeCompare(b.created_at));
	if (filter.order === "newest") {
		found.reverse();
	}
	return { notes: found.slice(0, filter.limit), total: found.length };
}

function matches(note: NoteMetadata, filter: { customer?: string; tag?: string }): boolean {
	const customerFits =
		filter.customer === undefined || note.customer.toLowerCase().includes(filter.customer.toLowerCase());
	const tagFits = filter.tag === undefined || note.tag?.toLowerCase() === filter.tag.toLowerCase();
	return customerFits && tagFits;
}
