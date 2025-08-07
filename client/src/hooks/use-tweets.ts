import { useQuery } from "@tanstack/react-query";
import { fetchTweets } from "@/lib/api";
import { Tweet } from "@shared/schema";

export function useTweets(keyword: string, limit = 20) {
  return useQuery<Tweet[]>({
    queryKey: ["/api/tweets", keyword, limit],
    queryFn: () => fetchTweets(keyword, limit),
    enabled: !!keyword,
    refetchInterval: 60000, // Refresh every minute
  });
}
