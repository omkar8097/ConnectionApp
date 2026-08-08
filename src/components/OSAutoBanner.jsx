import React from 'react';
import { PLATFORMS } from '../utils/osDetector';
import { Monitor, Apple, Smartphone, Tablet, Terminal, Laptop, Check } from 'lucide-react';

export default function OSAutoBanner({ userOS, setUserOS, detectedOS }) {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Monitor': return <Monitor className="w-4 h-4" />;
      case 'Apple': return <Apple className="w-4 h-4" />;
      case 'Smartphone': return <Smartphone className="w-4 h-4" />;
      case 'Tablet': return <Tablet className="w-4 h-4" />;
      case 'Terminal': return <Terminal className="w-4 h-4" />;
      case 'Laptop': return <Laptop className="w-4 h-4" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-slate-900/60 light:bg-slate-200/80 border-y border-slate-800/80 light:border-slate-300 py-3.5 px-4 mb-8 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
        
        {/* Banner Title */}
        <div className="flex items-center space-x-2 text-slate-300 light:text-slate-700">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="font-semibold text-slate-100 light:text-slate-900">Guides Tailored For:</span>
          {userOS === detectedOS.os && (
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 light:text-emerald-600 border border-emerald-500/20 font-bold">
              Auto-Detected
            </span>
          )}
        </div>

        {/* Platform Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {PLATFORMS.map((p) => {
            const isSelected = userOS === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setUserOS(p.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl font-semibold text-xs transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold shadow-md shadow-cyan-500/20 scale-105'
                    : 'bg-slate-800/80 light:bg-white text-slate-300 light:text-slate-700 hover:bg-slate-700 light:hover:bg-slate-100 border border-slate-700/60 light:border-slate-300 shadow-sm'
                }`}
              >
                {getIcon(p.iconName)}
                <span>{p.name}</span>
                {isSelected && <Check className="w-3.5 h-3.5 ml-1 stroke-[3]" />}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
