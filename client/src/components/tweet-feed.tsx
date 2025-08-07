import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Smile, Frown, Meh } from "lucide-react";
import { Tweet } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface TweetFeedProps {
  tweets?: Tweet[];
  isLoading: boolean;
}

export default function TweetFeed({ tweets, isLoading }: TweetFeedProps) {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <Smile className="h-4 w-4 text-white" />;
      case 'negative':
        return <Frown className="h-4 w-4 text-white" />;
      default:
        return <Meh className="h-4 w-4 text-white" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'border-sentiment-positive bg-green-50 dark:bg-green-900/20';
      case 'negative':
        return 'border-sentiment-negative bg-red-50 dark:bg-red-900/20';
      default:
        return 'border-sentiment-neutral bg-gray-50 dark:bg-gray-700/20';
    }
  };

  const getSentimentBadgeColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-sentiment-positive';
      case 'negative':
        return 'bg-sentiment-negative';
      default:
        return 'bg-sentiment-neutral';
    }
  };

  const getSentimentTextColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'text-green-700 dark:text-green-300';
      case 'negative':
        return 'text-red-700 dark:text-red-300';
      default:
        return 'text-gray-700 dark:text-gray-300';
    }
  };

  if (isLoading) {
    return (
      <ScrollArea className="h-96 p-6">
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="border-l-4 border-gray-200 p-4 rounded-r-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Skeleton className="w-6 h-6 rounded-full" />
                  <Skeleton className="w-16 h-4" />
                  <Skeleton className="w-10 h-4" />
                </div>
                <Skeleton className="w-12 h-4" />
              </div>
              <Skeleton className="w-full h-12" />
            </div>
          ))}
        </div>
      </ScrollArea>
    );
  }

  if (!tweets || tweets.length === 0) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-2">No tweets found</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Try searching for a different keyword
          </p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-96 p-6" data-testid="scroll-tweet-feed">
      <div className="space-y-4">
        {tweets.map((tweet) => (
          <div
            key={tweet.id}
            className={`border-l-4 p-4 rounded-r-lg ${getSentimentColor(tweet.sentiment)}`}
            data-testid={`tweet-${tweet.id}`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${getSentimentBadgeColor(tweet.sentiment)}`}>
                  {getSentimentIcon(tweet.sentiment)}
                </div>
                <Badge
                  variant="outline"
                  className={`text-xs font-medium capitalize ${getSentimentTextColor(tweet.sentiment)}`}
                  data-testid={`badge-sentiment-${tweet.id}`}
                >
                  {tweet.sentiment}
                </Badge>
                <span className="text-xs text-gray-500" data-testid={`text-confidence-${tweet.id}`}>
                  {(tweet.confidence * 100).toFixed(1)}%
                </span>
              </div>
              <span className="text-xs text-gray-500" data-testid={`text-timestamp-${tweet.id}`}>
                {formatDistanceToNow(new Date(tweet.createdAt), { addSuffix: true })}
              </span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300" data-testid={`text-content-${tweet.id}`}>
              {tweet.text}
            </p>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
