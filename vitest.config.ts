import { defineVitestProject } from "@nuxt/test-utils/config";

export default defineVitestProject({
  test: {
    pool: "forks",
    maxWorkers: 1,
    setupFiles: ["./server/tests/setup.ts"],
    dir: "./server/tests",
    environment: "nuxt",
    globals: true,
    env: {
      VITEST: "true",
      NODE_ENV: "test",
    },
  },
});
