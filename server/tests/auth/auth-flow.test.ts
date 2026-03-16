import { describe, it, expect, beforeAll } from "vitest";
import type { TestHelpers } from "better-auth/plugins";
import { auth } from "~~/server/lib/auth";

describe("Auth Flow (Integration)", () => {
  let testHelpers: TestHelpers;

  beforeAll(async () => {
    const ctx = await auth.$context;
    testHelpers = ctx.test;
  });

  it("can create and save a user", async () => {
    const user = await testHelpers.createUser({
      email: "testuser@example.com",
      password: "Password123!",
    });

    await testHelpers.saveUser(user);

    const session = await auth.api.getSession({
      headers: await testHelpers.getAuthHeaders({ userId: user.id }),
    });

    expect(session).not.toBeNull();
    expect(session?.user.email).toBe("testuser@example.com");
  });

  it("signs in successfully with correct password", async () => {
    const user = testHelpers.createUser({
      email: "signinuser@example.com",
      password: "CorrectPass123!",
    });

    await testHelpers.saveUser(user);

    const {
      user: signedInUser,
      session,
      token,
    } = await testHelpers.login({
      userId: user.id,
    });

    expect(signedInUser.email).toBe("signinuser@example.com");
    expect(session.userId).toBe(user.id);
    expect(token).toBeDefined();
  });

  it("rejects wrong password", async () => {
    const user = await testHelpers.createUser({
      email: "badpass@example.com",
      password: "GoodPass789!",
    });

    await testHelpers.saveUser(user);

    await expect(
      auth.api.signInEmail({
        body: {
          email: "badpass@example.com",
          password: "Wrong!",
        },
      }),
    ).rejects.toThrow();
  });
});
