# Check of step-01-hello-world before commit

Checked on 2026-12-30 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are Claude's reading: check each quote yourself before you act on it.

**Where it ran:** the project thread, on Windows, with `--run` and `--live`. The skill's self-test fails on Windows because of a known problem in its scripts ([issue 42](https://github.com/panaversity/learn-mcp/issues/42)), so the three technical exceptions below were checked again by hand.

## 1. What the code found

5 exceptions:

- [ ] **"NOTES.md: no `Practice:` line: step 22's scorer reads it (not graded)"**. `NOTES.md` says that the questions will be attempted later. They are not graded.
- [ ] **"Git: no package-lock.json committed: pin versions"**. Nothing is committed yet. The file is there and must be part of the commit.
- [ ] **"`npm typecheck` exited with code 127. What it said: [WinError 2] The system cannot find the file specified"**. Likely because the script can't start `npm` on Windows (`check.py`, line 329). Run by hand on the same day: `npm run typecheck` ended with exit code 0.
- [ ] **"`npm test` exited with code 127. What it said: [WinError 2] The system cannot find the file specified"**. Likely the same cause. Run by hand on the same day: "Tests 1 passed (1)".
- [ ] **"The live server (--live): it answered HTTP 403: … Error 1010: Access denied"**. Likely because Cloudflare blocks the default signature of Python scripts. The same address answered HTTP 403 to `Python-urllib/3.13`, and HTTP 200 with `greet` and `get_time` to `curl/8`. The MCP Inspector, Claude and ChatGPT also reach it.

## 2. Claude's review: leads to check yourself

- [ ] **Fork synced.** Evidence found: the fork contains the bootcamp's latest commit, b6d3e5e.
- [ ] **All code in the step folder and pushed.** The code is there. It isn't committed or pushed yet.
- [ ] **No secrets.** Evidence found in the code's report: "No key, token, password or connection string in the step's files".
- [ ] **Deployed, and the `/mcp` URL works.** Evidence found: see the last exception above.
- [ ] **Works in Claude.** Evidence found: `claude.png` shows "Used learn-mcp-step-01: Greet a person".
- [ ] **Works in ChatGPT.** Evidence found: `chatgpt.png` shows "learn-mcp-step-01" and "Welcome to Stockroom". It shows "Greeting Sara warmly" and not the name `greet`; `chatgpt-tools.png` lists both tools.
- [ ] **NOTES.md starts with the live URL.** Evidence found: "Live server: https://learn-mcp-step-01.umar-lab.workers.dev/mcp" (`NOTES.md`, line 3).
- [ ] **Reflection.** Evidence found: three lines at the end of `NOTES.md`. They are the learner's words, with the language corrected by Claude.
- [ ] **NOTES.md in your own words.** Claude drafted the sections before the reflection. Check: does "My decisions" say what you would say?
- [ ] **Tag and form.** Not done yet.

## 3. Not checked

The submission form, and anything that happens after the commit.

## 4. Your decisions

- [x] The name in `chatgpt-tools.png` stays.
