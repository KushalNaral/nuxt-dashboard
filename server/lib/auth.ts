// This deals with the authentication powered by better auth
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./database";
import { testUtils } from "better-auth/plugins";
import * as schema from "../db/schema";
// here we will use mysql db for auth using drizzle orm
// its better and modern and plus we can just change the source later
// locally we use a local development version of mysql but in production it will be changed to a docker instance
export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "mysql",
    schema: schema,
  }),

  emailAndPassword: {
    enabled: true,
  },

  plugins: [testUtils()],

  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
});
