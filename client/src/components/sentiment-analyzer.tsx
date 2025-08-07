import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Search, Loader2 } from "lucide-react";
import { useSentimentAnalysis } from "@/hooks/use-sentiment";

export default function SentimentAnalyzer() {
  const [text, setText] = useState("I absolutely love this new product! It exceeded all my expectations.");
  const { mutate: analyzeSentiment, data: result, isPending } = useSentimentAnalysis();

  const handleAnalyze = () => {
    if (text.trim()) {
      analyzeSentiment({ text: text.trim() });
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'text-green-600 dark:text-green-400';
      case 'negative':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getSentimentBadgeVariant = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'default';
      case 'negative':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <Card className="shadow-xl" data-testid="card-sentiment-analyzer">
      <CardContent className="p-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Enter text to analyze:
            </label>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your text here... For example: 'I absolutely love this new product! It exceeded all my expectations.'"
              className="resize-none"
              rows={4}
              data-testid="textarea-sentiment-input"
            />
          </div>
          
          <Button
            onClick={handleAnalyze}
            disabled={isPending || !text.trim()}
            className="w-full py-4 font-semibold transition-all duration-200 transform hover:scale-105"
            data-testid="button-analyze-sentiment"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Analyze Sentiment
              </>
            )}
          </Button>
          
          {result && (
            <Card className="bg-gray-50 dark:bg-slate-700" data-testid="card-sentiment-result">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Analysis Result
                  </h3>
                  <Badge 
                    variant={getSentimentBadgeVariant(result.sentiment)}
                    className="capitalize"
                    data-testid="badge-sentiment-result"
                  >
                    {result.sentiment}
                  </Badge>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      Confidence Score:
                    </span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white" data-testid="text-confidence-score">
                      {(result.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Progress 
                    value={result.confidence * 100} 
                    className="w-full"
                    data-testid="progress-confidence"
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
