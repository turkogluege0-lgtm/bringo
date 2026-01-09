import { useState } from 'react';
import { Sparkles, TrendingUp, Search } from 'lucide-react';
import { trendDatabase } from './data/trends';
import { TrendCard } from './components/TrendCard';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  const [topic, setTopic] = useState('');
  const [displayedTrends, setDisplayedTrends] = useState<typeof trendDatabase>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const generateTrends = () => {
    if (!topic.trim()) return;

    setIsGenerating(true);
    setHasGenerated(false);

    setTimeout(() => {
      const matchedTrends = trendDatabase.filter(trend => {
        const searchTerm = topic.toLowerCase();
        return trend.keywords.some(keyword =>
          keyword.toLowerCase().includes(searchTerm) ||
          searchTerm.includes(keyword.toLowerCase())
        );
      });

      const trendsToShow = matchedTrends.length > 0
        ? matchedTrends
        : trendDatabase.slice(0, 35);

      setDisplayedTrends(trendsToShow);
      setIsGenerating(false);
      setHasGenerated(true);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      generateTrends();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-12 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-6 shadow-lg shadow-cyan-500/20">
            <Sparkles className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            TrendForge AI
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Transform any topic into viral-ready content ideas. Powered by AI-curated trend intelligence.
          </p>

          <div className="max-w-2xl mx-auto">
            <div className="relative flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter any topic or keyword..."
                  className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all backdrop-blur-sm"
                />
              </div>

              <button
                onClick={generateTrends}
                disabled={!topic.trim() || isGenerating}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-5 h-5" />
                    Generate Trends
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {hasGenerated && displayedTrends.length > 0 && (
          <div className="mt-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                {displayedTrends.length} Viral Trend Ideas
              </h2>
              <p className="text-slate-400">
                Curated specifically for: <span className="text-cyan-400 font-semibold">{topic}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedTrends.map((trend, index) => (
                <TrendCard key={trend.id} trend={trend} index={index} />
              ))}
            </div>
          </div>
        )}

        {hasGenerated && displayedTrends.length === 0 && (
          <div className="text-center mt-12 p-8 bg-slate-800/30 rounded-2xl border border-slate-700">
            <p className="text-slate-300 text-lg">
              No trends found for "{topic}". Try a different keyword!
            </p>
          </div>
        )}

        {!hasGenerated && (
          <div className="mt-16 text-center">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'AI-Powered', description: 'Smart trend matching based on your topic' },
                { title: '30+ Trends', description: 'Comprehensive viral content suggestions' },
                { title: 'Multi-Platform', description: 'Optimized for all social media platforms' }
              ].map((feature, i) => (
                <div key={i} className="p-6 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition-all">
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
