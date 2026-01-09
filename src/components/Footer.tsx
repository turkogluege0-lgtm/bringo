import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900/50 backdrop-blur-sm mt-auto">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="text-center">
          <p className="text-slate-400 flex items-center justify-center gap-2 flex-wrap">
            <span>Designed & Developed with</span>
            <Heart className="w-4 h-4 text-cyan-500 fill-cyan-500" />
            <span>by</span>
            <span className="text-cyan-400 font-semibold">Your Name</span>
          </p>
          <p className="text-slate-500 text-sm mt-2">
            TrendForge AI &copy; {new Date().getFullYear()} - All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
