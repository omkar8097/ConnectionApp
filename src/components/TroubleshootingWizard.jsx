import React, { useState } from 'react';
import { TROUBLESHOOTING_NODES } from '../data/troubleshootingData';
import { Wrench, RotateCcw, ChevronRight, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';

export default function TroubleshootingWizard({ onReset }) {
  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [history, setHistory] = useState(['start']);

  const currentNode = TROUBLESHOOTING_NODES[currentNodeId] || TROUBLESHOOTING_NODES['start'];

  const handleSelectOption = (nextId) => {
    setHistory([...history, nextId]);
    setCurrentNodeId(nextId);
  };

  const handleBack = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setCurrentNodeId(newHistory[newHistory.length - 1]);
    }
  };

  const handleRestart = () => {
    setHistory(['start']);
    setCurrentNodeId('start');
  };

  return (
    <div className="max-w-3xl mx-auto mb-16">
      <div className="glass-card p-6 sm:p-10 border border-amber-500/20">
        
        {/* Wizard Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">Interactive Troubleshooting Wizard</h3>
              <p className="text-xs text-slate-400">Follow the decision tree to fix connection problems</p>
            </div>
          </div>

          {history.length > 1 && (
            <button
              onClick={handleRestart}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Start Over</span>
            </button>
          )}
        </div>

        {/* Questionnaire Node */}
        {currentNode.question && (
          <div>
            <h4 className="text-lg font-bold text-slate-100 mb-4">
              {currentNode.question}
            </h4>

            <div className="space-y-3 mb-6">
              {currentNode.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.nextId)}
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 hover:bg-slate-800 text-left transition-all group"
                >
                  <span className="text-sm font-semibold text-slate-200 group-hover:text-white">
                    {opt.text}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Solution Leaf Node */}
        {currentNode.solutionTitle && (
          <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/30">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-lg mb-4">
              <AlertCircle className="w-5 h-5" />
              <span>{currentNode.solutionTitle}</span>
            </div>

            <div className="space-y-3 mb-6">
              {currentNode.solutionSteps.map((stepStr, sIdx) => (
                <div key={sIdx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-200 leading-relaxed">
                  {stepStr}
                </div>
              ))}
            </div>

            {currentNode.recommendedAction && (
              <div className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-300 font-semibold mb-6 flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Next Step: {currentNode.recommendedAction}</span>
              </div>
            )}
          </div>
        )}

        {/* Footer Navigation */}
        {history.length > 1 && (
          <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between">
            <button
              onClick={handleBack}
              className="flex items-center space-x-1 text-xs text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Previous Question</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
