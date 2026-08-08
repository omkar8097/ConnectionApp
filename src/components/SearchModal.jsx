import React, { useState, useEffect } from 'react';
import { Search, X, ChevronRight, Cpu, Volume2, Mic, Camera, Gamepad2, Printer, Radio } from 'lucide-react';

const SEARCHABLE_ITEMS = [
  { id: 'tws', title: 'TWS Wireless Earbuds (AirPods, Galaxy Buds, Sony, JBL)', category: 'Audio Output', icon: Volume2, desc: 'Monitor Left & Right earbud battery, ANC modes, and Web Audio 5-band EQ' },
  { id: 'speakers', title: 'Bluetooth Speakers & Headsets', category: 'Audio Output', icon: Volume2, desc: 'Real-time A2DP / Hands-Free Profile audio device telemetry' },
  { id: 'mics', title: 'Microphone & Audio Inputs', category: 'Audio Input', icon: Mic, desc: 'MediaDevices audio input stream monitoring' },
  { id: 'cameras', title: 'Webcams & USB Video Capture Cards', category: 'Video Input', icon: Camera, desc: 'Live video capture hardware inspection' },
  { id: 'gamepads', title: 'Wireless Gamepads & Controllers (Xbox, PlayStation, Generic)', category: 'Gamepad API', icon: Gamepad2, desc: 'Gamepad API joystick axis and button mapping' },
  { id: 'printers', title: 'USB & Wireless Network Printers', category: 'Printers', icon: Printer, desc: 'Direct USB & IP spooler printer telemetry' },
  { id: 'bluetooth-scanner', title: 'Web Bluetooth LE Signal Diagnostic Scanner', category: 'Diagnostics', icon: Cpu, desc: 'Scan live nearby Bluetooth Low Energy hardware adapter signals' },
];

export default function SearchModal({ isOpen, onClose, onOpenDiagnostic }) {
  const [query, setQuery] = useState('');

  // Handle Ctrl+K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const qLower = query.toLowerCase().trim();

  const filteredItems = SEARCHABLE_ITEMS.filter(item => {
    if (!qLower) return true;
    return (
      item.title.toLowerCase().includes(qLower) ||
      item.category.toLowerCase().includes(qLower) ||
      item.desc.toLowerCase().includes(qLower)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 sm:pt-24 px-3 sm:px-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-card p-4 sm:p-6 border border-cyan-500/30 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Search Input Bar */}
        <div className="relative flex items-center mb-4">
          <Search className="absolute left-3.5 w-5 h-5 text-cyan-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search peripherals, TWS earbuds, gamepads, webcams, bluetooth..."
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-900/90 light:bg-slate-100 text-slate-100 light:text-slate-900 placeholder-slate-500 border border-slate-700 light:border-slate-300 focus:outline-none focus:border-cyan-500 text-sm font-medium transition-colors"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute right-12 p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="ml-2 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white text-xs font-semibold"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
          <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center space-x-1.5 px-2">
            <Radio className="w-3.5 h-3.5" />
            <span>Search Results ({filteredItems.length})</span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="p-6 text-center text-slate-400 text-xs">
              No peripheral category matching "{query}"
            </div>
          ) : (
            filteredItems.map(item => {
              const ItemIcon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'bluetooth-scanner') {
                      onOpenDiagnostic();
                    }
                    onClose();
                  }}
                  className="p-3 rounded-xl bg-slate-900/70 light:bg-white border border-slate-800 light:border-slate-300 hover:border-cyan-500/40 hover:bg-slate-800 light:hover:bg-slate-50 cursor-pointer flex items-center justify-between text-xs transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      <ItemIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-100 light:text-slate-900 group-hover:text-cyan-400">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-400 light:text-slate-600 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
