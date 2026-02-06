import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";

describe("Agent Functionality", () => {
  describe("agent.status", () => {
    it("should return agent status", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.agent.status();

      expect(result).toBeDefined();
      expect(result.agentStatus).toBe("active");
      expect(result.version).toBe("1.0.0");
      expect(result.capabilities).toContain("Real-time price tracking");
      expect(result.capabilities).toContain("Sentiment analysis");
      expect(result.capabilities).toContain("Market insights");
      expect(result.capabilities).toContain("Community monitoring");
    });
  });

  describe("agent.prices.getLatest", () => {
    it("should return latest prices with default limit", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.agent.prices.getLatest({});

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data)).toBe(true);
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should return prices with custom limit", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.agent.prices.getLatest({ limit: 5 });

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data)).toBe(true);
    });
  });

  describe("agent.prices.track", () => {
    it("should track a crypto price", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.agent.prices.track({
        symbol: "BTC",
        name: "Bitcoin",
        priceUsd: "45000.00",
        priceChange24h: "+5.2",
        marketCap: "900000000000",
        volume24h: "30000000000",
      });

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
    });
  });

  describe("agent.sentiment.analyze", () => {
    it("should analyze sentiment for a symbol", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.agent.sentiment.analyze({
        symbol: "BTC",
        text: "Bitcoin is showing strong bullish signals with increasing adoption",
      });

      expect(result).toBeDefined();
      if (result.success) {
        expect(result.data).toBeDefined();
        expect(["positive", "negative", "neutral"]).toContain(
          result.data.sentiment
        );
        expect(result.data.score).toBeGreaterThanOrEqual(0);
        expect(result.data.score).toBeLessThanOrEqual(1);
        expect(result.data.analysis).toBeDefined();
      }
    });
  });

  describe("agent.sentiment.getLatest", () => {
    it("should get latest sentiment analysis for a symbol", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.agent.sentiment.getLatest({
        symbol: "BTC",
      });

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data)).toBe(true);
    });
  });

  describe("agent.insights.getLatest", () => {
    it("should get latest market insights", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await caller.agent.insights.getLatest({ limit: 5 });

      expect(result).toBeDefined();
      expect(result.success).toBe(true);
      expect(Array.isArray(result.data)).toBe(true);
    });
  });
});
