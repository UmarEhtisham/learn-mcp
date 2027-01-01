# Lesson progress

A bookmark for the teacher (Claude). It isn't graded and isn't evidence.

- **Step:** 02, tool design (`step-02-tool-design/`), started 2026-12-31. Step 01 is finished and tagged
- **Last finished:** step 02: code, live server, tests in both apps, `NOTES.md` and the work-checker. The learner still commits, tags `step-02-done` and pushes
- **Next:** step 03, resources and prompts (`step-03-resources-and-prompts/`), in a new thread
- **Decided:** a note has `id`, `customer` (the learner's idea), `text`, `tag` (optional) and `created_at`. The learner writes one tool and predicts results before each test
- **Open:** nothing
- **Before commit:** work-checker, submission checklist, "Talk it through with your teacher", then the final check in the main chat
- **Check again later:**
  - Why unit tests on a fake API still pass after the real API changes
  - Why a variable in a Worker can't be trusted between requests
  - Zod only checks: our code fills the output, and the model (or the person in the Inspector) fills the input
  - The model picks the tool, and the server only runs it
