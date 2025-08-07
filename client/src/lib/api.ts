import { apiRequest } from "./queryClient";

export interface SentimentResult {
  sentiment: "positive" | "negative" | "neutral";
  confidence: number;
}

export async function analyzeSentiment(text: string): Promise<SentimentResult> {
  const response = await apiRequest("POST", "/api/predict", { text });
  return response.json();
}

export async function fetchTweets(keyword: string, limit = 20) {
  const response = await apiRequest("GET", `/api/tweets?keyword=${encodeURIComponent(keyword)}&limit=${limit}`);
  return response.json();
}

export async function fetchSentimentStats(keyword?: string) {
  const url = keyword 
    ? `/api/stats?keyword=${encodeURIComponent(keyword)}`
    : "/api/stats";
  const response = await apiRequest("GET", url);
  return response.json();
}
