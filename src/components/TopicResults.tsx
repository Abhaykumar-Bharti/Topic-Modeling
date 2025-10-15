import { Badge } from './ui/badge';
import { Sparkles } from 'lucide-react';

interface TopicResultsProps {
  results: Array<{ topicNum: number; words: string[] }>;
}

export function TopicResults({ results }: TopicResultsProps) {
  if (results.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No topics to display
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {results.map((topic) => (
        <div
          key={topic.topicNum}
          className="p-4 rounded-lg border bg-gradient-to-r from-purple-50/50 to-blue-50/50"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3 className="text-purple-600">Topic {topic.topicNum}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {topic.words.length > 0 ? (
              topic.words.map((word, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-3 py-1 bg-white border border-purple-200 text-purple-700"
                >
                  {word}
                </Badge>
              ))
            ) : (
              <span className="text-muted-foreground">
                No significant words found
              </span>
            )}
          </div>
        </div>
      ))}
      
      <div className="mt-4 p-3 rounded-lg bg-muted/50 border border-dashed">
        <p className="text-muted-foreground">
          <strong>Note:</strong> Topics are extracted using Latent Dirichlet Allocation (LDA) and represent the most significant word clusters in your text.
        </p>
      </div>
    </div>
  );
}
