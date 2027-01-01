# Check of step-02-tool-design before commit

Checked on 2027-01-01 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are Claude's reading: check each quote yourself before you act on it.

**Where it ran:** the project thread, on Windows, with `--run` and `--live`. The skill's self-test fails on Windows because of a known problem in its scripts ([issue 42](https://github.com/panaversity/learn-mcp/issues/42)), so the three technical exceptions below were checked again by hand.

## 1. What the code found

5 exceptions:

- [ ] **"NOTES.md: no `Practice:` line: step 22's scorer reads it (not graded)"**. `NOTES.md` says that the questions will be attempted later. They are not graded.
- [ ] **"Git: no package-lock.json committed: pin versions"**. Nothing is committed yet. The file is there and must be part of the commit.
- [ ] **"`npm typecheck` exited with code 127. What it said: [WinError 2] The system cannot find the file specified"**. Likely because the script can't start `npm` on Windows. Run by hand on the same day: exit code 0.
- [ ] **"`npm test` exited with code 127. What it said: [WinError 2] The system cannot find the file specified"**. Likely the same cause. Run by hand on the same day: "Tests 8 passed (8)".
- [ ] **"The live server (--live): it answered HTTP 403: … Error 1010: Access denied"**. Likely because Cloudflare blocks the default signature of Python scripts. The same address answered HTTP 200 to `curl`, with all four tools. Claude and ChatGPT also reach it.

## 2. Claude's review: leads to check yourself

- [ ] **Fork synced.** Evidence missing: the bootcamp has a newer commit (b54e315) than this fork.
- [ ] **All code in the step folder and pushed.** The code is there. It isn't committed or pushed yet.
- [ ] **No secrets.** Evidence found in the code's report: "No key, token, password or connection string in the step's files". The KV namespace ID in `cloudflare.config.ts` isn't a secret.
- [ ] **Deployed, and the `/mcp` URL works.** Evidence found: see the last exception above.
- [ ] **Works in Claude.** Evidence found: `claude.png` shows "Created learn-mcp-step-02 note". It doesn't show the name `create_note`.
- [ ] **Works in ChatGPT.** Evidence found: `chatgpt.png` shows "learn-mcp-step-02" and "Note saved successfully". `chatgpt-tools.png` lists the four tool names.
- [ ] **NOTES.md starts with the live URL.** Evidence found: "Live server: https://learn-mcp-step-02.umar-lab.workers.dev/mcp" (`NOTES.md`, line 3).
- [ ] **Reflection.** Evidence found: three lines at the end of `NOTES.md`. They are the learner's words, with the language corrected by Claude.
- [ ] **NOTES.md in your own words.** Claude drafted the sections before the reflection. Check: does "My decisions" say what you would say?
- [ ] **The effect of the new description.** The reflection says "We had to change the description again so that the host would pick the appropriate tool" (`NOTES.md`, line 56). In the test, the same prompt still went to Claude's memory after that change, and a new prompt worked. Check: do you want to add that?
- [ ] **Tag and form.** Not done yet.

## 3. Not checked

The submission form, and anything that happens after the commit.

## 4. Your decisions

- [ ] The hours in `NOTES.md`, line 5: 12 is Claude's estimate.
- [ ] The text of "My decisions" and of the second reflection line.
