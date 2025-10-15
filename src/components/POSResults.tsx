import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface POSResultsProps {
  results: Array<{ word: string; tag: string }>;
}

const POS_TAG_COLORS: Record<string, string> = {
  NN: 'bg-blue-100 text-blue-700 border-blue-300',
  NNS: 'bg-blue-100 text-blue-700 border-blue-300',
  VB: 'bg-green-100 text-green-700 border-green-300',
  VBD: 'bg-green-100 text-green-700 border-green-300',
  VBG: 'bg-green-100 text-green-700 border-green-300',
  VBN: 'bg-green-100 text-green-700 border-green-300',
  JJ: 'bg-purple-100 text-purple-700 border-purple-300',
  RB: 'bg-orange-100 text-orange-700 border-orange-300',
  IN: 'bg-pink-100 text-pink-700 border-pink-300',
  DT: 'bg-yellow-100 text-yellow-700 border-yellow-300',
};

const POS_TAG_NAMES: Record<string, string> = {
  NN: 'Noun',
  NNS: 'Noun (plural)',
  VB: 'Verb',
  VBD: 'Verb (past)',
  VBG: 'Verb (gerund)',
  VBN: 'Verb (past participle)',
  JJ: 'Adjective',
  RB: 'Adverb',
  IN: 'Preposition',
  DT: 'Determiner',
};

export function POSResults({ results }: POSResultsProps) {
  const getTagColor = (tag: string) => {
    return POS_TAG_COLORS[tag] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const getTagName = (tag: string) => {
    return POS_TAG_NAMES[tag] || tag;
  };

  if (results.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No POS tags to display
      </div>
    );
  }

  return (
    <ScrollArea className="h-[400px] pr-4">
      <div className="space-y-3">
        {results.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
          >
            <span className="font-mono">{item.word}</span>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">→</span>
              <Badge
                variant="outline"
                className={`${getTagColor(item.tag)} border`}
              >
                {item.tag}
              </Badge>
              <span className="text-muted-foreground ml-1">
                ({getTagName(item.tag)})
              </span>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
