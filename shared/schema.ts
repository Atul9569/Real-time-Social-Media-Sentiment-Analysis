import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const tweets = pgTable("tweets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  text: text("text").notNull(),
  sentiment: varchar("sentiment", { enum: ["positive", "negative", "neutral"] }).notNull(),
  confidence: real("confidence").notNull(),
  keyword: text("keyword"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const sentimentAnalyses = pgTable("sentiment_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  text: text("text").notNull(),
  sentiment: varchar("sentiment", { enum: ["positive", "negative", "neutral"] }).notNull(),
  confidence: real("confidence").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertTweetSchema = createInsertSchema(tweets).omit({
  id: true,
  createdAt: true,
});

export const insertSentimentAnalysisSchema = createInsertSchema(sentimentAnalyses).omit({
  id: true,
  createdAt: true,
});

export type InsertTweet = z.infer<typeof insertTweetSchema>;
export type Tweet = typeof tweets.$inferSelect;
export type InsertSentimentAnalysis = z.infer<typeof insertSentimentAnalysisSchema>;
export type SentimentAnalysis = typeof sentimentAnalyses.$inferSelect;

export const sentimentPredictionSchema = z.object({
  text: z.string().min(1, "Text is required"),
});

export const tweetSearchSchema = z.object({
  keyword: z.string().min(1, "Keyword is required"),
  limit: z.number().min(1).max(100).optional().default(20),
});

export type SentimentPrediction = z.infer<typeof sentimentPredictionSchema>;
export type TweetSearch = z.infer<typeof tweetSearchSchema>;

export interface SentimentStats {
  total: number;
  positive: number;
  negative: number;
  neutral: number;
  positivePercentage: number;
  negativePercentage: number;
  neutralPercentage: number;
}
