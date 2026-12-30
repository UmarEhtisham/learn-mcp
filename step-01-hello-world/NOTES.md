# Step 01 notes: Hello World

Live server: https://learn-mcp-step-01.umar-lab.workers.dev/mcp
Route: FDE Hackathon
Hours: in class 0 · at home 13 · total 13 (approximate, including breaks)

## What I built and how to run it

A small remote MCP server on Cloudflare Workers with two tools:

- `greet` takes a name (1 to 100 characters) and returns a greeting.
- `get_time` takes an optional IANA time zone, such as `Asia/Karachi`, and returns the current time there.

`src/index.ts` receives each request, `src/server.ts` builds a new MCP server for it, and `src/tools.ts` holds the two tools.

Run these commands in `step-01-hello-world/`:

| Job | Command |
| --- | --- |
| Install the packages | `npm install` |
| Run on my computer, at `http://localhost:5173/mcp` | `npm run dev` |
| Open the MCP Inspector in a second terminal | `npx @modelcontextprotocol/inspector@2.21.0` |
| Check the types | `npm run typecheck` |
| Run the test | `npm test` |
| Sign in to Cloudflare | `npx cf auth login` |
| Deploy | `npx cf deploy` |

## My decisions

- **Time zone:** without a zone, `get_time` uses UTC and says so. An unknown zone, such as "Lahore", returns an error that names a correct example, so the model can try again.
- **A new server for each request:** the test sends 20 `greet` calls at the same time, and each answer has its own name. In a trial with one shared server, 19 of 20 calls failed with error 500.
- **Security update:** `npm audit` reported a problem in `vite-plus` 1.10.0, so I moved to 1.12.0 before deploying.
- **No login yet:** the two tools hold no private data. Login comes in step 4.

## Tests in Claude and ChatGPT

Both apps chose `greet` for a greeting and `get_time` for the time in Karachi.

- `claude.png` shows Claude calling `greet`, and `claude-connector.png` shows the connected live address.
- `chatgpt.png` shows ChatGPT using the server. ChatGPT writes "Greeting Sara warmly" and not the tool's name, so `chatgpt-tools.png` shows the two tools that it found.
- ChatGPT added its own words to the greeting. For the time, it also searched the web, while Claude used only my server.

## Practice

I will attempt the practice questions later, because time is short before the bootcamp submission.

## Reflection

- What I learned: I learned how to build the handler and the server, and then how to create the tools and register them with the server. I tested the tools locally with the MCP Inspector and used cf commands to deploy the server to Cloudflare. I got the live URL, added it to Claude and ChatGPT, and tested it in the chat.
- What was hard, and how I got past it: Nothing felt very hard. I come from Python, where we use FastAPI, so `fetch` was new to me. I asked about it and learned that here it receives the request from the client. I just had to follow the instructions, and the prompts were easy to understand.
- What I will learn next on my own: I will explore Cloudflare more.
