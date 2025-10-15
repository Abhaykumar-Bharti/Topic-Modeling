import { useState } from 'react';
import { Button } from './components/ui/button';
import { Textarea } from './components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Brain, FileText, Sparkles, Target } from 'lucide-react';
import { ProcessingSteps } from './components/ProcessingSteps';

const SAMPLE_TEXTS = [
  {
    title: "Artificial Intelligence",
    text: "Artificial intelligence is transforming the world in unprecedented ways. Machine learning algorithms are becoming more sophisticated every day, enabling computers to learn from data and make intelligent decisions. Deep learning models can now recognize images, understand natural language, and even generate creative content. The future of AI holds immense potential for solving complex problems in healthcare, education, and environmental conservation."
  },
  {
    title: "Climate Change",
    text: "Climate change represents one of the most pressing challenges facing humanity today. Rising global temperatures are causing ice caps to melt, sea levels to rise, and weather patterns to become increasingly unpredictable. Scientists worldwide are working tirelessly to develop sustainable solutions and renewable energy technologies. Governments and organizations must collaborate to reduce carbon emissions and protect our planet for future generations."
  },
  {
    title: "Space Exploration",
    text: "Space exploration continues to captivate human imagination and drive technological innovation. Modern spacecraft are equipped with advanced instruments that can analyze distant planets and galaxies. Astronauts conduct important scientific experiments aboard the International Space Station. Private companies are now joining government agencies in the quest to explore Mars and establish permanent settlements beyond Earth. The discoveries made in space have profound implications for our understanding of the universe."
  },
  {
    title: "Digital Marketing",
    text: "Digital marketing has revolutionized how businesses connect with customers online. Social media platforms provide powerful tools for targeted advertising and brand engagement. Content marketing strategies focus on creating valuable information that attracts and retains audiences. Email campaigns and search engine optimization help companies increase their online visibility and drive conversions."
  }
];

interface ProcessingResults {
  cleanedTokens: string[];
  posTagged: Array<{ word: string; tag: string }>;
  stemmed: string[];
  lemmatized: string[];
  nounPhrases: string[];
  topicPhrase: string;
}

export default function App() {
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<ProcessingResults | null>(null);

  // Simple stemmer function
  const stem = (word: string): string => {
    // Basic stemming rules
    if (word.endsWith('ing')) return word.slice(0, -3);
    if (word.endsWith('ed')) return word.slice(0, -2);
    if (word.endsWith('ly')) return word.slice(0, -2);
    if (word.endsWith('tion')) return word.slice(0, -4) + 't';
    if (word.endsWith('ment')) return word.slice(0, -4);
    if (word.endsWith('ness')) return word.slice(0, -4);
    if (word.endsWith('able')) return word.slice(0, -4);
    if (word.endsWith('ful')) return word.slice(0, -3);
    if (word.endsWith('ous')) return word.slice(0, -3);
    if (word.endsWith('ive')) return word.slice(0, -3);
    if (word.endsWith('s') && word.length > 3) return word.slice(0, -1);
    return word;
  };

  // Simple lemmatizer function
  const lemmatize = (word: string): string => {
    const lemmaMap: Record<string, string> = {
      'running': 'run', 'runs': 'run', 'ran': 'run',
      'better': 'good', 'best': 'good',
      'going': 'go', 'goes': 'go', 'went': 'go', 'gone': 'go',
      'making': 'make', 'makes': 'make', 'made': 'make',
      'taking': 'take', 'takes': 'take', 'took': 'take', 'taken': 'take',
      'computers': 'computer', 'algorithms': 'algorithm',
      'technologies': 'technology', 'companies': 'company',
      'planets': 'planet', 'galaxies': 'galaxy',
      'scientists': 'scientist', 'governments': 'government',
      'organizations': 'organization', 'problems': 'problem',
      'solutions': 'solution', 'challenges': 'challenge',
      'businesses': 'business', 'customers': 'customer',
      'platforms': 'platform', 'strategies': 'strategy',
      'campaigns': 'campaign', 'decisions': 'decision',
      'models': 'model', 'images': 'image',
      'patterns': 'pattern', 'instruments': 'instrument',
      'experiments': 'experiment', 'agencies': 'agency',
      'implications': 'implication', 'discoveries': 'discovery',
    };
    return lemmaMap[word] || word;
  };

  const performAnalysis = (text: string): ProcessingResults => {
    const stopwords = ['the', 'is', 'at', 'which', 'on', 'a', 'an', 'as', 'are', 'was', 'were', 'been', 'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can', 'of', 'for', 'to', 'in', 'and', 'or', 'but', 'from', 'with', 'by', 'this', 'that', 'these', 'those', 'their', 'our', 'your'];
    
    // Step 1: Clean and tokenize
    const cleaned = text.toLowerCase().replace(/[^a-z\s]/g, ' ');
    const allTokens = cleaned.split(/\s+/).filter(word => word.length > 0);
    const cleanedTokens = allTokens.filter(word => !stopwords.includes(word));
    
    // Step 2: POS tagging
    const posTagged = cleanedTokens.map(word => {
      let tag = 'NN'; // Default to noun
      
      if (word.endsWith('ing')) tag = 'VBG';
      else if (word.endsWith('ed')) tag = 'VBD';
      else if (word.endsWith('ly')) tag = 'RB';
      else if (word.endsWith('tion') || word.endsWith('ment') || word.endsWith('ness')) tag = 'NN';
      else if (word.endsWith('able') || word.endsWith('ful') || word.endsWith('ous') || word.endsWith('ive')) tag = 'JJ';
      else if (['very', 'quite', 'too', 'extremely', 'highly', 'increasingly'].includes(word)) tag = 'RB';
      else if (['good', 'bad', 'new', 'old', 'big', 'small', 'great', 'important', 'digital', 'modern', 'future', 'complex', 'powerful', 'valuable', 'sustainable', 'sophisticated', 'creative', 'global'].includes(word)) tag = 'JJ';
      
      return { word, tag };
    });
    
    // Step 3: Stemming
    const stemmed = cleanedTokens.map(word => stem(word));
    
    // Step 4: Lemmatization
    const lemmatized = cleanedTokens.map(word => lemmatize(word));
    
    // Step 5: Extract Noun Phrases (Adjective* + Noun+)
    // Grammar: NP: {<JJ>*<NN.*>+}
    const nounPhrases: string[] = [];
    let i = 0;
    
    while (i < posTagged.length) {
      const currentPhrase: string[] = [];
      
      // Collect any adjectives
      while (i < posTagged.length && posTagged[i].tag.startsWith('JJ')) {
        currentPhrase.push(posTagged[i].word);
        i++;
      }
      
      // Collect nouns (must have at least one)
      const nounStart = i;
      while (i < posTagged.length && posTagged[i].tag.startsWith('NN')) {
        currentPhrase.push(posTagged[i].word);
        i++;
      }
      
      // If we found at least one noun (with optional adjectives before it)
      if (i > nounStart && currentPhrase.length > 0) {
        nounPhrases.push(currentPhrase.join(' '));
      } else {
        // Move to next token if we didn't find a noun
        if (i === nounStart) i++;
      }
    }
    
    // Step 6: Count phrase frequency and create topic phrase
    const phraseFreq: Record<string, number> = {};
    nounPhrases.forEach(phrase => {
      phraseFreq[phrase] = (phraseFreq[phrase] || 0) + 1;
    });
    
    const topPhrases = Object.entries(phraseFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([phrase]) => phrase);
    
    const topicPhrase = topPhrases
      .map(phrase => phrase.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' '))
      .join(' | ');
    
    return {
      cleanedTokens,
      posTagged,
      stemmed,
      lemmatized,
      nounPhrases,
      topicPhrase: topicPhrase || 'No Clear Topic Detected'
    };
  };

  const handleProcess = async () => {
    if (!inputText.trim()) return;
    
    setIsProcessing(true);
    setResults(null);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const analysisResults = performAnalysis(inputText);
    setResults(analysisResults);
    setIsProcessing(false);
  };

  const handleReset = () => {
    setInputText('');
    setResults(null);
  };

  const loadSampleText = (text: string) => {
    setInputText(text);
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Brain className="w-10 h-10 text-black" />
            <h1 className="text-black"><strong>Topic Modeling</strong></h1>
          </div>
          <p className="text-muted-foreground">Automatic Topic Extraction using NLP</p>
        </div>

        {/* Input Section */}
        <Card className="shadow-xl mb-6 border-2">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <CardTitle>Input Your Text</CardTitle>
            </div>
            <CardDescription>
              Enter or select sample text to extract topics automatically
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <div className="mb-4">
              <label className="text-muted-foreground mb-3 block">
                📚 Try sample texts:
              </label>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_TEXTS.map((sample, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => loadSampleText(sample.text)}
                    className="hover:bg-blue-50 hover:border-blue-300 transition-all"
                  >
                    {sample.title}
                  </Button>
                ))}
              </div>
            </div>
            <Textarea
              placeholder="Enter your text or paragraph here... (e.g., 'Artificial intelligence is transforming the world...')"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="min-h-[180px] resize-none border-2 focus:border-blue-400"
            />
            <div className="flex gap-3">
              <Button
                onClick={handleProcess}
                disabled={!inputText.trim() || isProcessing}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Extract Topics
                  </>
                )}
              </Button>
              {results && (
                <Button variant="outline" onClick={handleReset} className="border-2">
                  Reset
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {results && (
          <>
            {/* Predicted Topic - Hero Display */}
            <Card className="shadow-xl mb-6 border-4 border-purple-300 bg-gradient-to-br from-purple-50 via-white to-blue-50">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Target className="w-8 h-8 text-purple-600" />
                    <h2 className="text-purple-600">Predicted Topic</h2>
                  </div>
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-6 rounded-2xl shadow-lg inline-block">
                    <p className="text-muted-foreground text-white/80 mb-2">
                      🎯 Main Topic Extracted:
                    </p>
                    <h1 className="text-white">{results.topicPhrase}</h1>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Processing Steps */}
            <ProcessingSteps results={results} />
          </>
        )}

        {/* Empty State */}
        {!results && !isProcessing && (
          <Card className="shadow-xl border-2 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center mb-6">
                <Brain className="w-12 h-12 text-purple-600" />
              </div>
              <h3 className="text-muted-foreground mb-2">
                Ready to Extract Topics
              </h3>
              <p className="text-muted-foreground">
                Enter your text above and click "Extract Topics" to see the magic happen! ✨
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
