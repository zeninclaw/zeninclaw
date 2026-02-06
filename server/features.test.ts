import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock context for testing
function createMockContext(): TrpcContext {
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

describe("Zeninclaw Features", () => {
  const ctx = createMockContext();
  const caller = appRouter.createCaller(ctx);

  describe("Email Subscription", () => {
    it("should subscribe a valid email", async () => {
      const result = await caller.email.subscribe({
        email: "test@example.com",
      });

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(result.message).toContain("subscribed");
    });

    it("should reject invalid email", async () => {
      try {
        await caller.email.subscribe({
          email: "invalid-email",
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("Blog Posts", () => {
    it("should retrieve blog posts list", async () => {
      const posts = await caller.blog.list();

      expect(Array.isArray(posts)).toBe(true);
      // Posts may be empty initially
      if (posts.length > 0) {
        expect(posts[0]).toHaveProperty("title");
        expect(posts[0]).toHaveProperty("slug");
        expect(posts[0]).toHaveProperty("content");
      }
    });

    it("should handle non-existent blog post", async () => {
      const post = await caller.blog.getBySlug({
        slug: "non-existent-post-xyz",
      });

      expect(post).toBeUndefined();
    });
  });

  describe("Testimonials", () => {
    it("should retrieve approved testimonials", async () => {
      const testimonials = await caller.testimonials.list();

      expect(Array.isArray(testimonials)).toBe(true);
      // Testimonials may be empty initially
      if (testimonials.length > 0) {
        expect(testimonials[0]).toHaveProperty("author");
        expect(testimonials[0]).toHaveProperty("content");
      }
    });
  });

  describe("Authentication", () => {
    it("should return null user for public context", async () => {
      const user = await caller.auth.me();

      expect(user).toBeNull();
    });
  });
});
