import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "learn-mcp-step-02",
		compatibilityDate: "2026-12-31",
		entrypoint,
		env: {
			// The KV store for the notes. The code reaches it as env.NOTES.
			NOTES: bindings.kv({ id: "9d09ae0cbcf547da916b023a1831852a" }),
		},
		observability: {
			enabled: true,
			logs: { enabled: true },
		},
	},
});
