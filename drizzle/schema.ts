import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Blog posts table
export const blogPosts = mysqlTable("blog_posts", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  category: varchar("category", { length: 100 }).notNull(), // e.g., "News", "Update", "Guide"
  author: varchar("author", { length: 255 }).notNull(),
  image: varchar("image", { length: 512 }),
  published: int("published").default(0).notNull(), // 0 = draft, 1 = published
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

// Testimonials/Shoutouts table
export const testimonials = mysqlTable("testimonials", {
  id: int("id").autoincrement().primaryKey(),
  author: varchar("author", { length: 255 }).notNull(),
  role: varchar("role", { length: 255 }),
  content: text("content").notNull(),
  avatar: varchar("avatar", { length: 512 }),
  twitterHandle: varchar("twitter_handle", { length: 100 }),
  approved: int("approved").default(0).notNull(), // 0 = pending, 1 = approved
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

// Email subscriptions table
export const emailSubscriptions = mysqlTable("email_subscriptions", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  subscribed: int("subscribed").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EmailSubscription = typeof emailSubscriptions.$inferSelect;
export type InsertEmailSubscription = typeof emailSubscriptions.$inferInsert;

// Crypto price tracking table
export const cryptoPrices = mysqlTable("crypto_prices", {
  id: int("id").autoincrement().primaryKey(),
  symbol: varchar("symbol", { length: 50 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  price: text("price").notNull(),
  priceUsd: text("price_usd").notNull(),
  priceChange24h: text("price_change_24h"),
  marketCap: text("market_cap"),
  volume24h: text("volume_24h"),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type CryptoPrice = typeof cryptoPrices.$inferSelect;
export type InsertCryptoPrice = typeof cryptoPrices.$inferInsert;

// Sentiment analysis table
export const sentimentAnalysis = mysqlTable("sentiment_analysis", {
  id: int("id").autoincrement().primaryKey(),
  symbol: varchar("symbol", { length: 50 }).notNull(),
  sentiment: varchar("sentiment", { length: 50 }).notNull(),
  score: text("score").notNull(),
  source: varchar("source", { length: 100 }).notNull(),
  analysis: text("analysis"),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type SentimentAnalysis = typeof sentimentAnalysis.$inferSelect;
export type InsertSentimentAnalysis = typeof sentimentAnalysis.$inferInsert;

// Price alerts table
export const priceAlerts = mysqlTable("price_alerts", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  symbol: varchar("symbol", { length: 50 }).notNull(),
  targetPrice: text("target_price").notNull(),
  condition: varchar("condition", { length: 50 }).notNull(),
  active: int("active").default(1).notNull(),
  triggered: int("triggered").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type PriceAlert = typeof priceAlerts.$inferSelect;
export type InsertPriceAlert = typeof priceAlerts.$inferInsert;

// Agent tasks/jobs table
export const agentTasks = mysqlTable("agent_tasks", {
  id: int("id").autoincrement().primaryKey(),
  taskType: varchar("task_type", { length: 100 }).notNull(),
  symbol: varchar("symbol", { length: 50 }),
  status: varchar("status", { length: 50 }).notNull(),
  result: text("result"),
  error: text("error"),
  nextRun: timestamp("next_run"),
  lastRun: timestamp("last_run"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type AgentTask = typeof agentTasks.$inferSelect;
export type InsertAgentTask = typeof agentTasks.$inferInsert;

// Market insights table
export const marketInsights = mysqlTable("market_insights", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  symbols: varchar("symbols", { length: 500 }),
  insightType: varchar("insight_type", { length: 100 }).notNull(),
  confidence: text("confidence"),
  published: int("published").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type MarketInsight = typeof marketInsights.$inferSelect;
export type InsertMarketInsight = typeof marketInsights.$inferInsert;
