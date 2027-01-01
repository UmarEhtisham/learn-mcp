# A bad tool and a good tool

Both tools do the same job: they list the saved notes. The bad one is in [src/bad-tool.ts](src/bad-tool.ts), and the server doesn't use it. The good one is `list_notes` in [src/tools.ts](src/tools.ts).

A rep asks: "What did we write about Karachi Foods?"

| | Bad: `data` | Good: `list_notes` |
| --- | --- | --- |
| **Name** | Says nothing about notes | Says what it does, in the user's word: notes |
| **Description** | None | What it returns, when to use it, and when to use `get_note` instead |
| **Input** | `q`, which can be anything | `customer`, `tag`, `order` and `limit`, each with a rule and an explanation |
| **Answer** | Raw JSON | A short text, and data fields with a fixed shape |
| **Hint** | None, so an app may treat it as dangerous | `readOnlyHint`, so an app can run it without asking each time |

## Why the good one gets called correctly more often

The model never sees the code. It sees the name, the description and the input.

1. **It can find the tool.** Nothing in `data` fits a question about notes, so the model may skip it or pick another tool.
2. **It can fill in the input.** With `q`, the model has to guess: a name, a whole sentence or an ID? If it sends `{ "customer": "Karachi Foods" }` as `q`, the code searches for the text `[object Object]`, finds nothing, and the rep hears that there are no notes. With `customer`, there is nothing to guess.
3. **Mistakes are caught.** The good input refuses a wrong value and says which values are allowed. The bad input accepts everything, so a mistake looks like a normal, empty answer.

This comparison comes from reading the two designs, not from a measurement. The test in Claude and ChatGPT shows how the good tools do in practice.
