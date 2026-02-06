import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getBlogPosts,
  getBlogPostBySlug,
  getApprovedTestimonials,
  subscribeEmail,
  getLatestCryptoPrices,
  getCryptoPriceBySymbol,
  getLatestSentimentAnalysis,
  getPublishedMarketInsights,
  saveCryptoPrice,
  saveSentimentAnalysis,
} from "./db";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  blog: router({
    list: publicProcedure.query(async () => {
      return getBlogPosts();
    }),
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return getBlogPostBySlug(input.slug);
      }),
  }),

  testimonials: router({
    list: publicProcedure.query(async () => {
      return getApprovedTestimonials();
    }),
  }),

  email: router({
    subscribe: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        try {
          await subscribeEmail(input.email);
          return { success: true, message: "Successfully subscribed!" };
        } catch (error) {
          console.error("Email subscription error:", error);
          return {
            success: false,
            message: "Failed to subscribe. Please try again.",
          };
        }
      }),
  }),

  // AI Agent - Crypto Price Tracking
  agent: router({
    prices: router({
      getLatest: publicProcedure
        .input(z.object({ limit: z.number().optional() }).optional())
        .query(async ({ input }) => {
          try {
            const prices = await getLatestCryptoPrices(input?.limit || 50);
            return {
              success: true,
              data: prices,
              timestamp: new Date(),
            };
          } catch (error) {
            console.error("Failed to fetch prices:", error);
            return {
              success: false,
              data: [],
              error: "Failed to fetch prices",
            };
          }
        }),

      getBySymbol: publicProcedure
        .input(z.object({ symbol: z.string() }))
        .query(async ({ input }) => {
          try {
            const price = await getCryptoPriceBySymbol(input.symbol);
            return {
              success: true,
              data: price,
            };
          } catch (error) {
            console.error("Failed to fetch price:", error);
            return {
              success: false,
              data: null,
              error: "Failed to fetch price",
            };
          }
        }),

      track: publicProcedure
        .input(
          z.object({
            symbol: z.string(),
            name: z.string(),
            priceUsd: z.string(),
            priceChange24h: z.string().optional(),
            marketCap: z.string().optional(),
            volume24h: z.string().optional(),
          })
        )
        .mutation(async ({ input }) => {
          try {
            await saveCryptoPrice({
              symbol: input.symbol,
              name: input.name,
              price: input.priceUsd,
              priceUsd: input.priceUsd,
              priceChange24h: input.priceChange24h,
              marketCap: input.marketCap,
              volume24h: input.volume24h,
            });
            return { success: true, message: "Price tracked successfully" };
          } catch (error) {
            console.error("Failed to track price:", error);
            return { success: false, error: "Failed to track price" };
          }
        }),
    }),

    sentiment: router({
      analyze: publicProcedure
        .input(
          z.object({
            symbol: z.string(),
            text: z.string(),
          })
        )
        .mutation(async ({ input }) => {
          try {
            const response = await invokeLLM({
              messages: [
                {
                  role: "system",
                  content:
                    "You are a crypto sentiment analysis expert. Analyze the provided text and return a JSON object with sentiment (positive/negative/neutral), score (0-1), and brief analysis.",
                },
                {
                  role: "user",
                  content: `Analyze sentiment for ${input.symbol}: ${input.text}`,
                },
              ],
              response_format: {
                type: "json_schema",
                json_schema: {
                  name: "sentiment_analysis",
                  strict: true,
                  schema: {
                    type: "object",
                    properties: {
                      sentiment: {
                        type: "string",
                        enum: ["positive", "negative", "neutral"],
                      },
                      score: { type: "number", minimum: 0, maximum: 1 },
                      analysis: { type: "string" },
                    },
                    required: ["sentiment", "score", "analysis"],
                    additionalProperties: false,
                  },
                },
              },
            });

            const result = JSON.parse(
              response.choices[0].message.content as string
            );

            await saveSentimentAnalysis({
              symbol: input.symbol,
              sentiment: result.sentiment,
              score: JSON.stringify(result.score),
              source: "llm_analysis",
              analysis: result.analysis,
            });

            return {
              success: true,
              data: result,
            };
          } catch (error) {
            console.error("Sentiment analysis error:", error);
            return {
              success: false,
              error: "Failed to analyze sentiment",
            };
          }
        }),

      getLatest: publicProcedure
        .input(z.object({ symbol: z.string() }))
        .query(async ({ input }) => {
          try {
            const sentiments = await getLatestSentimentAnalysis(input.symbol);
            return {
              success: true,
              data: sentiments,
            };
          } catch (error) {
            console.error("Failed to fetch sentiment:", error);
            return {
              success: false,
              data: [],
              error: "Failed to fetch sentiment",
            };
          }
        }),
    }),

    insights: router({
      getLatest: publicProcedure
        .input(z.object({ limit: z.number().optional() }).optional())
        .query(async ({ input }) => {
          try {
            const insights = await getPublishedMarketInsights(
              input?.limit || 10
            );
            return {
              success: true,
              data: insights,
            };
          } catch (error) {
            console.error("Failed to fetch insights:", error);
            return {
              success: false,
              data: [],
              error: "Failed to fetch insights",
            };
          }
        }),
    }),

    status: publicProcedure.query(async () => {
      return {
        agentStatus: "active",
        lastUpdate: new Date(),
        capabilities: [
          "Real-time price tracking",
          "Sentiment analysis",
          "Market insights",
          "Community monitoring",
        ],
        version: "1.0.0",
      };
    }),
  }),
});

export type AppRouter = typeof appRouter;
