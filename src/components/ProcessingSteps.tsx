import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Sparkles, Tags, Scissors, Leaf, Filter, CheckCircle } from 'lucide-react';

interface ProcessingResults {
  cleanedTokens: string[];
  posTagged: Array<{ word: string; tag: string }>;
  stemmed: string[];
  lemmatized: string[];
  nounPhrases: string[];
  topicPhrase: string;
}

interface ProcessingStepsProps {
  results: ProcessingResults;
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
};

export function ProcessingSteps({ results }: ProcessingStepsProps) {
  const getTagColor = (tag: string) => {
    return POS_TAG_COLORS[tag] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const getTagName = (tag: string) => {
    return POS_TAG_NAMES[tag] || tag;
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-muted-foreground">Processing Pipeline Steps</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step 1: Cleaned Tokens */}
        <Card className="shadow-lg border-2 hover:shadow-xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-green-600" />
              <span className="text-green-600">Step 1: Cleaned Tokens</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-muted-foreground mb-4">
              Text cleaned and tokenized (stopwords removed)
            </p>
            <ScrollArea className="h-[200px] rounded-lg border p-4 bg-gray-50">
              <div className="flex flex-wrap gap-2">
                {results.cleanedTokens.map((token, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-green-100 text-green-700 border border-green-300"
                  >
                    {token}
                  </Badge>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Step 2: POS Tagged */}
        <Card className="shadow-lg border-2 hover:shadow-xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50">
            <CardTitle className="flex items-center gap-2">
              <Tags className="w-5 h-5 text-blue-600" />
              <span className="text-blue-600">Step 2: POS Tagging</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-muted-foreground mb-4">
              Parts of speech identified for each token
            </p>
            <ScrollArea className="h-[200px] rounded-lg border p-4 bg-gray-50">
              <div className="space-y-2">
                {results.posTagged.slice(0, 15).map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 rounded bg-white border"
                  >
                    <span className="font-mono">{item.word}</span>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`${getTagColor(item.tag)} border text-xs`}
                      >
                        {item.tag}
                      </Badge>
                      <span className="text-muted-foreground text-xs">
                        {getTagName(item.tag)}
                      </span>
                    </div>
                  </div>
                ))}
                {results.posTagged.length > 15 && (
                  <p className="text-muted-foreground text-center pt-2">
                    ... and {results.posTagged.length - 15} more
                  </p>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Step 3: Stemmed Words */}
        <Card className="shadow-lg border-2 hover:shadow-xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
            <CardTitle className="flex items-center gap-2">
              <Scissors className="w-5 h-5 text-orange-600" />
              <span className="text-orange-600">Step 3: Stemming</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-muted-foreground mb-4">
              Words reduced to their root form (stem)
            </p>
            <ScrollArea className="h-[200px] rounded-lg border p-4 bg-gray-50">
              <div className="flex flex-wrap gap-2">
                {results.stemmed.map((word, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-orange-100 text-orange-700 border border-orange-300"
                  >
                    {word}
                  </Badge>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Step 4: Lemmatized Words */}
        <Card className="shadow-lg border-2 hover:shadow-xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
            <CardTitle className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-teal-600" />
              <span className="text-teal-600">Step 4: Lemmatization</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-muted-foreground mb-4">
              Words converted to their dictionary form (lemma)
            </p>
            <ScrollArea className="h-[200px] rounded-lg border p-4 bg-gray-50">
              <div className="flex flex-wrap gap-2">
                {results.lemmatized.map((word, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-teal-100 text-teal-700 border border-teal-300"
                  >
                    {word}
                  </Badge>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Step 5: Noun Phrases - Full Width */}
      <Card className="shadow-lg border-2 hover:shadow-xl transition-shadow">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span className="text-purple-600">Step 5: Extracted Noun Phrases</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <p className="text-muted-foreground mb-4">
            Meaningful phrases extracted using grammar pattern: Adjective(s) + Noun(s)
          </p>
          <div className="rounded-lg border-2 border-purple-200 p-6 bg-gradient-to-br from-purple-50/50 to-pink-50/50">
            <div className="flex flex-wrap gap-3">
              {results.nounPhrases.length > 0 ? (
                results.nounPhrases.map((phrase, index) => (
                  <Badge
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0"
                  >
                    {phrase}
                  </Badge>
                ))
              ) : (
                <span className="text-muted-foreground">No noun phrases found</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="shadow-lg border-2 border-green-300 bg-gradient-to-r from-green-50 to-emerald-50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-green-600 mb-2">
                ✅ NLP Processing Complete!
              </h3>
              <p className="text-muted-foreground">
                The project successfully performed text preprocessing, POS tagging, stemming, 
                lemmatization, and extracted noun phrases to identify the main topic: <strong>{results.topicPhrase}</strong>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
