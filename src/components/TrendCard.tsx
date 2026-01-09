import { useState } from 'react';
import {
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Linkedin,
  TrendingUp,
  type LucideIcon
} from 'lucide-react';

interface Trend {
  id: number;
  title: string;
  description: string;
  platform: string;
  keywords: string[];
}

interface TrendCardProps {
  trend: Trend;
  index: number;
}

const platformIcons: Record<string, LucideIcon> = {
  'Instagram': Instagram,
  'TikTok': TrendingUp,
  'Twitter': Twitter,
  'Facebook': Facebook,
  'YouTube': Youtube,
  'LinkedIn': Linkedin,
  'All Platforms': TrendingUp
};

const platformColors: Record<string, string> = {
  'Instagram': 'from-pink-500 to-orange-500',
  'TikTok': 'from-cyan-500 to-blue-500',
  'Twitter': 'from-blue-400 to-blue-600',
  'Facebook': 'from-blue-600 to-blue-800',
  'YouTube': 'from-red-500 to-red-700',
  'LinkedIn': 'from-blue-600 to-cyan-600',
  'All Platforms': 'from-cyan-500 to-blue-600'
};

export function TrendCard({ trend, index }: TrendCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = platformIcons[trend.platform] || TrendingUp;
  const gradientColor = platformColors[trend.platform] || platformColors['All Platforms'];

  return (
    <div
      className="trend-card opacity-0 animate-fade-in-up"
      style={{
        animationDelay: `${index * 50}ms`,
        animationFillMode: 'forwards'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-1 h-full flex flex-col p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 bg-gradient-to-br ${gradientColor} rounded-lg transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs font-semibold text-slate-400 bg-slate-700/50 px-3 py-1 rounded-full">
            {trend.platform}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 leading-tight">
          {trend.title}
        </h3>

        <p className="text-slate-300 text-sm leading-relaxed flex-1">
          {trend.description}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-700">
          <div className="flex flex-wrap gap-2">
            {trend.keywords.slice(0, 3).map((keyword, i) => (
              <span
                key={i}
                className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded"
              >
                #{keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
