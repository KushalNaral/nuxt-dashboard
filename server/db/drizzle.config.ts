import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const isTest = process.env.VITEST === "true" || process.env.NODE_ENV === "test";

export default defineConfig({
  schema: "./server/db/schema.ts",
  out: isTest
    ? "./server/db/drizzle-test/migrations"
    : "./server/db/drizzle/migrations",
  dialect: "mysql",
  dbCredentials: {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || (isTest ? "admin" : "root"),
    password: process.env.DB_PASSWORD,
    database: isTest
      ? process.env.DB_TEST_NAME || "yenyasoft_backend_test"
      : process.env.DB_NAME || "yenya_dashboard",
    port: Number(process.env.DB_PORT || 3306),
  },
  verbose: true,
});
