// server/lib/database.ts
import { createPool } from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";

const isTestEnv =
  process.env.VITEST === "true" || process.env.NODE_ENV === "test";

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || (isTestEnv ? "admin" : "root"),
  password: process.env.DB_PASSWORD || "",
  database: isTestEnv
    ? process.env.DB_TEST_NAME || "yenya_dashboard_test"
    : process.env.DB_NAME || "yenya_dashboard",
  timezone: "Z",
  waitForConnections: true,
  connectionLimit: isTestEnv ? 5 : 10,
  queueLimit: 0,
};

const pool = createPool(dbConfig);

export const db = drizzle(pool);

export { pool, isTestEnv };
