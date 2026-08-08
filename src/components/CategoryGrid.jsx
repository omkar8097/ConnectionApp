import React from 'react';
import { PERIPHERAL_CATEGORIES } from '../data/peripheralsData';
import { Speaker, Mouse, Keyboard, Printer, ChevronRight, Check } from 'lucide-react';

export default function CategoryGrid({ onSelectCategory }) {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Speaker': return <Speaker className="w-8 h-8 text-cyan-400" />;
      case 'Mouse': return <Mouse className="w-8 h-8 text-indigo-400" />;
      case 'Keyboard': return <Keyboard className="w-8 h-8 text-emerald-400" />;
      case 'Printer': return <Printer className="w-8 h-8 text-amber-400" />;
      default: return <Speaker className="w-8 h-8" />;
    }
  };

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Browse Hardware Categories</h3>
          <p className="text-slate-400 text-xs mt-1">Explore connection methods across desktop & mobile platforms</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PERIPHERAL_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className="group glass-card p-6 cursor-pointer flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 border border-slate-700/60 hover:border-cyan-500/50"
          >
            <div>
              {/* Category Top Bar */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-colors">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                  {cat.badge}
                </span>
              </div>

              {/* Title & Description */}
              <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                {cat.title}
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed mt-2">
                {cat.description}
              </p>
            </div>

            {/* Bottom Arrow CTA */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
              <span>View Connection Guides</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
