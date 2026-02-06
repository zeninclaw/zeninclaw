import { eq, desc, or, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  BlogPost,
  InsertBlogPost,
  InsertTestimonial,
  blogPosts,
  testimonials,
  emailSubscriptions,
  cryptoPrices,
  InsertCryptoPrice,
  sentimentAnalysis,
  InsertSentimentAnalysis,
  priceAlerts,
  InsertPriceAlert,
  agentTasks,
  InsertAgentTask,
  marketInsights,
  InsertMarketInsight,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Blog post queries
export async function getBlogPosts(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.published, 1))
    .orderBy(desc(blogPosts.createdAt))
    .limit(limit);
}

export async function getBlogPostBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.slug, slug))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createBlogPost(post: InsertBlogPost) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(blogPosts).values(post);
}

// Testimonial queries
export async function getApprovedTestimonials() {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(testimonials)
    .where(eq(testimonials.approved, 1))
    .orderBy(desc(testimonials.createdAt));
}

export async function createTestimonial(testimonial: InsertTestimonial) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(testimonials).values(testimonial);
}

// Email subscription queries
export async function subscribeEmail(email: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  try {
    await db
      .insert(emailSubscriptions)
      .values({ email, subscribed: 1 })
      .onDuplicateKeyUpdate({
        set: { subscribed: 1, updatedAt: new Date() },
      });
  } catch (error) {
    console.error("[Database] Failed to subscribe email:", error);
    throw error;
  }
}

// Crypto price queries
export async function saveCryptoPrice(price: InsertCryptoPrice) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(cryptoPrices).values(price);
}

export async function getLatestCryptoPrices(limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(cryptoPrices)
    .orderBy(desc(cryptoPrices.timestamp))
    .limit(limit);
}

export async function getCryptoPriceBySymbol(symbol: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(cryptoPrices)
    .where(eq(cryptoPrices.symbol, symbol))
    .orderBy(desc(cryptoPrices.timestamp))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Sentiment analysis queries
export async function saveSentimentAnalysis(analysis: InsertSentimentAnalysis) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(sentimentAnalysis).values(analysis);
}

export async function getLatestSentimentAnalysis(symbol: string) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(sentimentAnalysis)
    .where(eq(sentimentAnalysis.symbol, symbol))
    .orderBy(desc(sentimentAnalysis.timestamp))
    .limit(10);
}

// Price alert queries
export async function createPriceAlert(alert: InsertPriceAlert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(priceAlerts).values(alert);
}

export async function getActivePriceAlerts(userId?: number) {
  const db = await getDb();
  if (!db) return [];
  if (userId) {
    return db
      .select()
      .from(priceAlerts)
      .where(and(eq(priceAlerts.userId, userId), eq(priceAlerts.active, 1)));
  }
  return db.select().from(priceAlerts).where(eq(priceAlerts.active, 1));
}

// Agent task queries
export async function createAgentTask(task: InsertAgentTask) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(agentTasks).values(task);
}

export async function getAgentTasksByType(taskType: string) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(agentTasks)
    .where(eq(agentTasks.taskType, taskType))
    .orderBy(desc(agentTasks.createdAt));
}

export async function updateAgentTask(
  taskId: number,
  updates: Partial<InsertAgentTask>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(agentTasks).set(updates).where(eq(agentTasks.id, taskId));
}

// Market insight queries
export async function createMarketInsight(insight: InsertMarketInsight) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(marketInsights).values(insight);
}

export async function getPublishedMarketInsights(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(marketInsights)
    .where(eq(marketInsights.published, 1))
    .orderBy(desc(marketInsights.createdAt))
    .limit(limit);
}

export async function getMarketInsightsByType(insightType: string) {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(marketInsights)
    .where(eq(marketInsights.insightType, insightType))
    .orderBy(desc(marketInsights.createdAt));
}
