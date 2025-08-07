import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sentimentPredictionSchema, tweetSearchSchema } from "@shared/schema";
import { SentimentService } from "./services/sentiment_service.js";
import { TwitterService } from "./services/twitter_service.js";

export async function registerRoutes(app: Express): Promise<Server> {
  const sentimentService = new SentimentService();
  const twitterService = new TwitterService();

  // Initialize services
  await sentimentService.initialize();

  // Sentiment prediction endpoint
  app.post("/api/predict", async (req, res) => {
    try {
      const { text } = sentimentPredictionSchema.parse(req.body);
      
      const result = await sentimentService.analyzeSentiment(text);
      
      // Store the analysis
      await storage.createSentimentAnalysis({
        text,
        sentiment: result.sentiment,
        confidence: result.confidence,
      });

      res.json(result);
    } catch (error) {
      console.error("Error in sentiment prediction:", error);
      res.status(400).json({ 
        message: error instanceof Error ? error.message : "Invalid request" 
      });
    }
  });

  // Get tweets endpoint
  app.get("/api/tweets", async (req, res) => {
    try {
      const keyword = req.query.keyword as string;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;

      if (!keyword) {
        // Return stored tweets if no keyword specified
        const tweets = await storage.getAllTweets(limit);
        return res.json(tweets);
      }

      // Fetch new tweets and analyze them
      const tweets = await twitterService.fetchTweets(keyword, limit);
      const analyzedTweets = [];

      for (const tweetText of tweets) {
        const sentiment = await sentimentService.analyzeSentiment(tweetText);
        const tweet = await storage.createTweet({
          text: tweetText,
          sentiment: sentiment.sentiment,
          confidence: sentiment.confidence,
          keyword,
        });
        analyzedTweets.push(tweet);
      }

      res.json(analyzedTweets);
    } catch (error) {
      console.error("Error fetching tweets:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to fetch tweets" 
      });
    }
  });

  // Get sentiment statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const keyword = req.query.keyword as string;
      const stats = await storage.getSentimentStats(keyword);
      res.json(stats);
    } catch (error) {
      console.error("Error getting stats:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to get statistics" 
      });
    }
  });

  // Get recent sentiment analyses
  app.get("/api/analyses", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const analyses = await storage.getSentimentAnalyses(limit);
      res.json(analyses);
    } catch (error) {
      console.error("Error getting analyses:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to get analyses" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
