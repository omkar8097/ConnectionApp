import React from 'react';
import { Radio, Search, Sun, Moon, Cpu, Monitor, Apple, Smartphone, Tablet, Terminal, Laptop } from 'lucide-react';

export default function Header({ 
  detectedOS, 
  userOS, 
  setUserOS, 
  darkMode, 
  setDarkMode, 
  onOpenSearch, 
  activeTab, 
  setActiveTab,
  onOpenDiagnostic,
  peripheralCount = 0
}) {
  const getOSIcon = (osKey) => {
    switch (osKey) {
      case 'windows': return <Monitor className="w-4 h-4 text-blue-400" />;
      case 'mac': return <Apple className="w-4 h-4 text-slate-300" />;
      case 'android': return <Smartphone className="w-4 h-4 text-emerald-400" />;
      case 'ios': return <Tablet className="w-4 h-4 text-indigo-400" />;
      case 'linux': return <Terminal className="w-4 h-4 text-amber-400" />;
      case 'chromeos': return <Laptop className="w-4 h-4 text-cyan-400" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 glass-header">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group flex-shrink-0"
          >
            <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Radio className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <span className="text-lg sm:text-xl font-bold tracking-tight gradient-text">ConnectionApp</span>
              <span className="inline-flex items-center ml-0 sm:ml-2 text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-medium w-fit">
                ⚡ {peripheralCount} Live
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={onOpenDiagnostic}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all shadow-sm"
            >
              <Cpu className="w-4 h-4" />
              <span>Hardware Scanner</span>
            </button>
          </nav>

          {/* Right Action Bar (Mobile Responsive) */}
          <div className="flex items-center space-x-1.5 sm:space-x-3">
            
            {/* Mobile Hardware Scanner Trigger */}
            <button
              onClick={onOpenDiagnostic}
              className="flex md:hidden items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold"
              title="Open Hardware Scanner"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span className="text-[11px]">Scan</span>
            </button>

            {/* Detected OS Badge */}
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-xs font-medium text-slate-300">
              <span className="text-slate-400">OS:</span>
              <div className="flex items-center space-x-1 text-cyan-400 font-semibold">
                {getOSIcon(detectedOS.os)}
                <span>{detectedOS.name}</span>
              </div>
            </div>

            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800/90 text-slate-400 hover:text-slate-200 border border-slate-700/70 hover:border-cyan-500/50 transition-all text-xs font-medium"
              title="Search guides (Ctrl+K)"
            >
              <Search className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-400">
                Ctrl K
              </kbd>
            </button>

            {/* Dark/Light Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 shadow-sm transition-all hover:scale-105 active:scale-95 text-xs font-semibold"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
                  <span className="hidden sm:inline text-amber-300">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span className="hidden sm:inline text-indigo-600">Dark</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
