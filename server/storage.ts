import { type Tweet, type InsertTweet, type SentimentAnalysis, type InsertSentimentAnalysis, type SentimentStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Tweet operations
  createTweet(tweet: InsertTweet): Promise<Tweet>;
  getTweetsByKeyword(keyword: string, limit?: number): Promise<Tweet[]>;
  getAllTweets(limit?: number): Promise<Tweet[]>;
  
  // Sentiment analysis operations
  createSentimentAnalysis(analysis: InsertSentimentAnalysis): Promise<SentimentAnalysis>;
  getSentimentAnalyses(limit?: number): Promise<SentimentAnalysis[]>;
  
  // Statistics
  getSentimentStats(keyword?: string): Promise<SentimentStats>;
}

export class MemStorage implements IStorage {
  private tweets: Map<string, Tweet>;
  private sentimentAnalyses: Map<string, SentimentAnalysis>;

  constructor() {
    this.tweets = new Map();
    this.sentimentAnalyses = new Map();
  }

  async createTweet(insertTweet: InsertTweet): Promise<Tweet> {
    const id = randomUUID();
    const tweet: Tweet = {
      ...insertTweet,
      id,
      keyword: insertTweet.keyword || null,
      createdAt: new Date(),
    };
    this.tweets.set(id, tweet);
    return tweet;
  }

  async getTweetsByKeyword(keyword: string, limit = 20): Promise<Tweet[]> {
    const allTweets = Array.from(this.tweets.values())
      .filter(tweet => tweet.keyword?.toLowerCase().includes(keyword.toLowerCase()))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    
    return allTweets.slice(0, limit);
  }

  async getAllTweets(limit = 20): Promise<Tweet[]> {
    const allTweets = Array.from(this.tweets.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    
    return allTweets.slice(0, limit);
  }

  async createSentimentAnalysis(insertAnalysis: InsertSentimentAnalysis): Promise<SentimentAnalysis> {
    const id = randomUUID();
    const analysis: SentimentAnalysis = {
      ...insertAnalysis,
      id,
      createdAt: new Date(),
    };
    this.sentimentAnalyses.set(id, analysis);
    return analysis;
  }

  async getSentimentAnalyses(limit = 50): Promise<SentimentAnalysis[]> {
    const allAnalyses = Array.from(this.sentimentAnalyses.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    
    return allAnalyses.slice(0, limit);
  }

  async getSentimentStats(keyword?: string): Promise<SentimentStats> {
    let tweets = Array.from(this.tweets.values());
    
    if (keyword) {
      tweets = tweets.filter(tweet => 
        tweet.keyword?.toLowerCase().includes(keyword.toLowerCase())
      );
    }

    const total = tweets.length;
    const positive = tweets.filter(tweet => tweet.sentiment === "positive").length;
    const negative = tweets.filter(tweet => tweet.sentiment === "negative").length;
    const neutral = tweets.filter(tweet => tweet.sentiment === "neutral").length;

    return {
      total,
      positive,
      negative,
      neutral,
      positivePercentage: total > 0 ? (positive / total) * 100 : 0,
      negativePercentage: total > 0 ? (negative / total) * 100 : 0,
      neutralPercentage: total > 0 ? (neutral / total) * 100 : 0,
    };
  }
}

export const storage = new MemStorage();
