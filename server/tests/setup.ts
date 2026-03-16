import { beforeEach } from "vitest";
import { sql } from "drizzle-orm";
import { db } from "../lib/database";

const authTables = ["session", "account", "verification", "user"];

beforeEach(async () => {
  await db.execute(sql`SET FOREIGN_KEY_CHECKS = 0`);

  for (const table of authTables) {
    await db.execute(sql.raw(`TRUNCATE TABLE \`${table}\``));
  }

  await db.execute(sql`SET FOREIGN_KEY_CHECKS = 1`);
});
