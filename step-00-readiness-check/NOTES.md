# Step 00 notes: Are You Ready? Readiness Check

Route: FDE Hackathon
Hours: in class 0 · at home 11 · total 11 (approximate, including breaks)

## My tool versions

| Tool | Version |
| --- | --- |
| Node.js | 26.15.1 |
| npm | 11.21.3 |
| git | 2.56.1 |
| cf (Cloudflare CLI) | 1.4.0 |

The self-tests of both bootcamp skills passed in my Claude chat: work-checker 38 of 38, practice-questions 29 of 29. On my Windows computer they fail because of a known problem in the scripts ([issue 42](https://github.com/panaversity/learn-mcp/issues/42)).

## The seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Fork and clone done. Passes when this file is committed, tagged and pushed | Nothing |
| 2. The terminal | Yes | Nothing |
| 3. Reading TypeScript | Yes, on the first try after the lessons | 13.1, 13.3, 13.6, 14.2, 14.4, 14.5, 14.8, 14.9 |
| 4. HTTP, JSON and APIs | Yes, with some help to find `default_branch` | Nothing before the test |
| 5. SQL basics | Yes | Nothing |
| 6. Keeping secrets safe | Yes, on the second try | 14.7 ("Where does the key go?"), 17.8 ("Where do the secrets live?") |
| 7. Working with Claude in a Claude project | Yes | Nothing |

## What I learned along the way

- **Environment variables:** a variable set in one terminal window is temporary, so a new window doesn't have it.
- **Promises:** a promise is like a wrapper that has the value inside, and `await` unlocks it.
- **Guard and cast:** for a strong check, use `text is Terms`. To pass a value without a check, use `text as Terms`.
- **Type checker and Zod:** the type checker is the tool that reads the code while we type it. Libraries like Zod check the data that comes from outside the code.
- **Missing `await`:** if an async call has no `await`, first check for `Promise.all` or `gather`.
- **Keys in SQL:** a primary key gives each row in a table a unique ID. A foreign key links tables through a column.

## Reflection

- What I learned: The most useful thing was how to use Zod: how the type checker works, and how Zod checks and validates the data on the go.
- What was hard, and how I got past it: The hardest part was async and await: how a call starts the function and gives back a promise, and how `Promise.all` is used. I got past it by going through the examples and asking questions.
- What I will learn next on my own: I will explore Cloudflare more.
