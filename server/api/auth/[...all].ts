import { auth } from "~~/server/lib/auth";

export default defineEventHandler(async (event) => {
  // toWebRequest(event) is a Nitro/Nuxt utility that bridges the gap between h3's event model
  // and the web-standard Request that many modern auth libs (including better-auth) expect.
  // It handles headers, method, body, URL, etc., correctly.
  // The return value of auth.handler() is a Response (or Promise<Response>),
  // which Nitro knows how to send back to the client.
  return auth.handler(toWebRequest(event));
});
