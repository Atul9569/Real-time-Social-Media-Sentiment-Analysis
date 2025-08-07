import { useMutation, useQuery } from "@tanstack/react-query";
import { analyzeSentiment, fetchSentimentStats } from "@/lib/api";
import { useToast } from "./use-toast";
import { SentimentStats } from "@shared/schema";

export function useSentimentAnalysis() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ text }: { text: string }) => analyzeSentiment(text),
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to analyze sentiment",
        variant: "destructive",
      });
    },
  });
}

export function useSentimentStats(keyword?: string) {
  return useQuery<SentimentStats>({
    queryKey: ["/api/stats", keyword],
    queryFn: () => fetchSentimentStats(keyword),
    refetchInterval: 30000, // Refresh every 30 seconds
  });
}
