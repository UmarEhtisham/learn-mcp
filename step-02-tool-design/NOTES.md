# Step 02 notes: Designing Good Tools

Live server: https://learn-mcp-step-02.umar-lab.workers.dev/mcp
Route: FDE Hackathon
Hours: in class 0 · at home 12 · total 12 (approximate, including breaks)

## What I built and how to run it

The server now keeps customer notes for a sales rep. It has four tools:

| Tool | What it does | Hint |
| --- | --- | --- |
| `create_note` | Saves a note about one customer | `destructiveHint: false` |
| `list_notes` | Lists notes in short form, by customer or tag | `readOnlyHint: true` |
| `get_note` | Returns one full note by its ID | `readOnlyHint: true` |
| `delete_note` | Deletes one note by its ID | `destructiveHint: true` |

`src/tools.ts` holds the tools, and `src/notes.ts` saves and reads the notes in Workers KV (the `NOTES` binding in `cloudflare.config.ts`). `src/bad-tool.ts` is bad on purpose and isn't used by the server. `comparison.md` explains why.

Run these commands in `step-02-tool-design/`:

| Job | Command |
| --- | --- |
| Install the packages | `npm install` |
| Run on my computer | `npm run dev` |
| Check the types | `npm run typecheck` |
| Run the 8 tests | `npm test` |
| Create the KV store (once) | `npx cf kv namespaces create --title learn-mcp-step-02-notes` |
| Deploy | `npx cf deploy` |

## My decisions

- **A `customer` field:** I added it to the note, because a rep looks for notes by customer.
- **KV and not memory:** Cloudflare can run several copies of the server, so the notes must be in a shared place that each copy can read.
- **`delete_note`:** I wrote this tool and the four hints myself. One hint was first inside `outputSchema`. The typecheck passed, but two tests failed, and I moved it.
- **Errors:** my first error text said only that the note doesn't exist. Now it also says what to do next: call `list_notes`.
- **No login yet:** anyone with the address can read and delete the notes, so I save only made-up ones. Login comes in step 4.

## Tests in Claude and ChatGPT

With the connector on and "our customer notes" in the prompt, both apps picked the right tools: `create_note`, `list_notes`, `get_note` and `delete_note`.

- **Claude, first try:** "Write that down for me" went to Claude's own memory and not to my server. I changed the start of the `create_note` description, and the same prompt still went to memory. "Add this to our customer notes" worked.
- **ChatGPT, first try:** it didn't use the server until I chose the connector in the chat.
- **Shared notes:** ChatGPT found the note that I had saved from Claude.
- **Before a delete:** Claude showed the note and asked. ChatGPT showed an Allow/Deny box that didn't say which note.
- **Screenshots:** `claude.png` and `chatgpt.png` show a note being saved in each app. ChatGPT doesn't write the tool's name there, so `chatgpt-tools.png` shows the four tools that it found.

## Practice

I will attempt the practice questions later, because time is short before the bootcamp submission.

## Reflection

- What I learned: I learned what a good tool is. A good tool must have a proper name, a valid description, input and output schemas, and annotations. Tools can refer to each other in some situations, like a wrong ID can lead the model towards `list_notes`. The short text returned by a tool is used by the model, whereas the structured content can be used further.
- What was hard, and how I got past it: The hard part was to use normal sentences without using tool names. We had to change the description again so that the host would pick the appropriate tool.
- What I will learn next on my own: I will practice more on tool handling through hosts.
