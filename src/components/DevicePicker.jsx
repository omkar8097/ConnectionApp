import React, { useState } from 'react';
import { PERIPHERAL_CATEGORIES, CONNECTION_TYPES } from '../data/peripheralsData';
import { PLATFORMS } from '../utils/osDetector';
import { Speaker, Mouse, Keyboard, Printer, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export default function DevicePicker({ userOS, onSelectGuide }) {
  const [selectedCategory, setSelectedCategory] = useState('speakers');
  const [selectedConnection, setSelectedConnection] = useState('bluetooth');

  const activeCategoryObj = PERIPHERAL_CATEGORIES.find(c => c.id === selectedCategory);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Speaker': return <Speaker className="w-6 h-6 text-cyan-400" />;
      case 'Mouse': return <Mouse className="w-6 h-6 text-indigo-400" />;
      case 'Keyboard': return <Keyboard className="w-6 h-6 text-emerald-400" />;
      case 'Printer': return <Printer className="w-6 h-6 text-amber-400" />;
      default: return <Speaker className="w-6 h-6" />;
    }
  };

  const handleGoToGuide = () => {
    const guideKey = `${selectedCategory}-${selectedConnection}`;
    onSelectGuide(guideKey);
  };

  return (
    <div className="relative overflow-hidden glass-card p-6 sm:p-8 mb-12 border border-cyan-500/20">
      
      {/* Decorative Glow background */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Device Selector</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            What device are you trying to connect?
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Select your hardware and connection method to view tailored step-by-step instructions.
          </p>
        </div>

        {/* Step 1: Select Peripheral Category */}
        <div className="mb-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Step 1: Choose Peripheral Category
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PERIPHERAL_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    // auto pick valid connection type
                    if (!cat.connectionTypes.includes(selectedConnection)) {
                      setSelectedConnection(cat.connectionTypes[0]);
                    }
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-lg shadow-cyan-500/10 ring-2 ring-cyan-500/40'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="mb-2 p-2.5 rounded-lg bg-slate-900/60">
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  <span className="font-semibold text-sm text-center">{cat.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Connection Type */}
        <div className="mb-8">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Step 2: Choose Connection Technology
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeCategoryObj.connectionTypes.map((connKey) => {
              const conn = CONNECTION_TYPES[connKey];
              const isSelected = selectedConnection === connKey;
              return (
                <button
                  key={connKey}
                  onClick={() => setSelectedConnection(connKey)}
                  className={`flex items-start space-x-3 p-3.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-indigo-500/20 border-indigo-400 text-white shadow-md ring-2 ring-indigo-500/40'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="mt-0.5">
                    {isSelected ? (
                      <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-600"></div>
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-white">{conn.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{conn.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={handleGoToGuide}
            className="flex items-center space-x-2 px-8 py-3.5 rounded-xl font-bold text-base gradient-btn shadow-lg shadow-cyan-500/25 hover:scale-105 transition-all"
          >
            <span>View Step-by-Step Guide for {PLATFORMS.find(p => p.id === userOS)?.name || 'Your OS'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
}
