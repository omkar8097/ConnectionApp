import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { GUIDES_DATABASE, CONNECTION_TYPES } from '../data/peripheralsData';
import { PLATFORMS } from '../utils/osDetector';
import { 
  CheckCircle2, Circle, Clock, Gauge, ArrowLeft, Copy, Check, 
  AlertTriangle, ThumbsUp, ThumbsDown, Printer, Terminal, Sparkles, Share2, HelpCircle 
} from 'lucide-react';

export default function GuideViewer({ guideKey, userOS, setUserOS, onBack }) {
  const guideData = GUIDES_DATABASE[guideKey];
  const [completedSteps, setCompletedSteps] = useState({});
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [feedbackGiven, setFeedbackGiven] = useState(null);

  if (!guideData) {
    return (
      <div className="glass-card p-8 text-center my-8">
        <h3 className="text-xl font-bold text-white">Guide Not Found</h3>
        <p className="text-slate-400 text-sm mt-2">The requested connection guide is not available yet.</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-sm">
          Return to Home
        </button>
      </div>
    );
  }

  // Active OS platform content
  const activePlatformContent = guideData.platforms[userOS] || guideData.platforms['windows'];
  const steps = activePlatformContent.steps || [];

  // Step completion calculation
  const totalSteps = steps.length;
  const currentCompletedCount = steps.filter((_, idx) => completedSteps[idx]).length;
  const progressPercent = totalSteps > 0 ? Math.round((currentCompletedCount / totalSteps) * 100) : 0;

  // Toggle step complete
  const toggleStep = (idx) => {
    const nextState = { ...completedSteps, [idx]: !completedSteps[idx] };
    setCompletedSteps(nextState);

    // Trigger confetti when 100% finished
    const newCompletedCount = steps.filter((_, i) => nextState[i]).length;
    if (newCompletedCount === totalSteps && totalSteps > 0) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // fallback
      }
    }
  };

  const handleCopyCommand = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const connTypeObj = CONNECTION_TYPES[guideData.connectionType];

  return (
    <div className="max-w-4xl mx-auto mb-16">
      
      {/* Top Back Navigation & Action bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700 hover:border-cyan-500/40 text-xs font-semibold transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" />
          <span>Back to All Peripherals</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition-colors"
            title="Print or Save PDF"
          >
            <Printer className="w-4 h-4 text-slate-400" />
            <span className="hidden sm:inline">Print Guide</span>
          </button>
        </div>
      </div>

      {/* Guide Main Card */}
      <div className="glass-card p-6 sm:p-10 border border-slate-700/80">
        
        {/* Header Metadata Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
            {connTypeObj ? connTypeObj.label : guideData.connectionType}
          </span>

          <span className="flex items-center space-x-1 px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Est. {guideData.estimatedTime}</span>
          </span>

          <span className="flex items-center space-x-1 px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium">
            <Gauge className="w-3.5 h-3.5 text-emerald-400" />
            <span>Difficulty: {guideData.difficulty}</span>
          </span>

          <span className="text-slate-500 text-xs ml-auto hidden sm:inline">
            Updated {guideData.updatedDate}
          </span>
        </div>

        {/* Guide Main Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-6">
          {guideData.title}
        </h1>

        {/* Platform OS Selector Tabs */}
        <div className="mb-8 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-xs font-bold text-slate-400 px-3 pt-1 pb-2">
            SELECT HOST OPERATING SYSTEM:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-1.5">
            {PLATFORMS.map((p) => {
              const isActive = userOS === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setUserOS(p.id);
                    setCompletedSteps({});
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all text-center ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 scale-105'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-2">
            <span>Guide Progress ({currentCompletedCount} of {totalSteps} steps completed)</span>
            <span className="text-cyan-400">{progressPercent}% Done</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Prerequisites Section */}
        {guideData.prerequisites && (
          <div className="mb-8 p-4 rounded-xl bg-slate-800/50 border border-slate-700/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Before You Begin (Prerequisites)</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {guideData.prerequisites.map((req, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Step-by-Step Cards */}
        <div className="space-y-6 mb-10">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
            <span>Step-by-Step Instructions for</span>
            <span className="text-cyan-400">{activePlatformContent.platformName}</span>
          </h3>

          {steps.map((step, idx) => {
            const isDone = !!completedSteps[idx];
            return (
              <div
                key={idx}
                onClick={() => toggleStep(idx)}
                className={`p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/40 shadow-sm'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start space-x-4">
                  
                  {/* Step Checkbox Button */}
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleStep(idx);
                    }}
                    className="mt-0.5 focus:outline-none"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-500/20" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-500 hover:text-cyan-400" />
                    )}
                  </button>

                  <div className="flex-1">
                    
                    {/* Step Title Header */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className={`text-base font-bold ${isDone ? 'text-emerald-300 line-through' : 'text-white'}`}>
                        Step {step.stepNumber}: {step.title}
                      </h4>
                      {step.visualTag && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-slate-700">
                          {step.visualTag}
                        </span>
                      )}
                    </div>

                    {/* Step Description */}
                    <p className="text-sm text-slate-300 leading-relaxed mb-3">
                      {step.description}
                    </p>

                    {/* Keyboard Shortcut badge */}
                    {step.shortcut && (
                      <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs text-amber-400 font-mono mb-3">
                        <span className="text-slate-500 font-sans text-[10px]">SHORTCUT:</span>
                        <span>{step.shortcut}</span>
                      </div>
                    )}

                    {/* Linux/Terminal Command Block */}
                    {step.command && (
                      <div className="mb-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-t-lg border-t border-x border-slate-800 font-mono">
                          <span className="flex items-center space-x-1">
                            <Terminal className="w-3.5 h-3.5 text-amber-400" />
                            <span>Terminal Command</span>
                          </span>
                          <button
                            onClick={() => handleCopyCommand(step.command, idx)}
                            className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 font-sans"
                          >
                            {copiedIndex === idx ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedIndex === idx ? 'Copied!' : 'Copy'}</span>
                          </button>
                        </div>
                        <pre className="cli-codeblock text-xs overflow-x-auto rounded-b-lg m-0">
                          <code>{step.command}</code>
                        </pre>
                      </div>
                    )}

                    {/* Pro Tip Callout */}
                    {step.tip && (
                      <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-200 mt-2">
                        <span className="font-bold text-cyan-400">PRO TIP: </span>
                        {step.tip}
                      </div>
                    )}

                    {/* Success Indicator */}
                    {step.successText && (
                      <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-semibold mt-2">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Expected result: {step.successText}</span>
                      </div>
                    )}

                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Common Pitfalls & Troubleshooting Section */}
        {activePlatformContent.pitfalls && activePlatformContent.pitfalls.length > 0 && (
          <div className="mb-10 p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30">
            <h4 className="text-sm font-bold text-amber-400 mb-3 flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Common Pitfalls & Fixes for {activePlatformContent.platformName}</span>
            </h4>
            <ul className="space-y-2 text-xs text-amber-200/90">
              {activePlatformContent.pitfalls.map((pit, pIdx) => (
                <li key={pIdx} className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{pit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Helpful Feedback Box */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-slate-400 font-medium flex items-center space-x-1.5">
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span>Was this connection guide helpful?</span>
          </span>

          {feedbackGiven ? (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
              ✓ Thank you for your feedback!
            </span>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setFeedbackGiven('yes')}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-emerald-400 hover:bg-slate-700 border border-slate-700 text-xs font-medium transition-all"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Yes, paired successfully!</span>
              </button>
              <button
                onClick={() => setFeedbackGiven('no')}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-rose-400 hover:bg-slate-700 border border-slate-700 text-xs font-medium transition-all"
              >
                <ThumbsDown className="w-3.5 h-3.5" />
                <span>Still having issues</span>
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
