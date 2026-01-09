import { Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">TrendForge</h2>
              <p className="text-slate-400 text-xs">AI Trend Generator</p>
            </div>
          </div>

          <div className="hidden sm:block">
            <span className="text-slate-400 text-sm">Create viral content instantly</span>
          </div>
        </div>
      </div>
    </header>
  );
}
