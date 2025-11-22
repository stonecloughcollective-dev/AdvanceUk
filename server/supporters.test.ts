import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createTestContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("supporters router", () => {
  it("should accept valid supporter signup data", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const testSupporter = {
      name: "Test User",
      email: "test@example.com",
      village: "Stoneclough",
      priorityIssue: "Canal & River Improvements",
      supportType: "I pledge my vote",
    };

    const result = await caller.supporters.add(testSupporter);
    expect(result).toEqual({ success: true });
  });

  it("should reject invalid email", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const invalidSupporter = {
      name: "Test User",
      email: "invalid-email",
      village: "Stoneclough",
      priorityIssue: "Canal & River Improvements",
      supportType: "I pledge my vote",
    };

    await expect(caller.supporters.add(invalidSupporter)).rejects.toThrow();
  });

  it("should reject empty name", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const invalidSupporter = {
      name: "",
      email: "test@example.com",
      village: "Stoneclough",
      priorityIssue: "Canal & River Improvements",
      supportType: "I pledge my vote",
    };

    await expect(caller.supporters.add(invalidSupporter)).rejects.toThrow();
  });

  it("should be able to list supporters", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.supporters.list();
    expect(Array.isArray(result)).toBe(true);
  });
});
