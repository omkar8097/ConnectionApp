import React from 'react';
import { Radio, ShieldCheck, Globe, Cpu } from 'lucide-react';

export default function Footer({ onSelectCategory, onOpenDiagnostic, setActiveTab }) {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Brand Column */}
        <div className="md:col-span-1">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-2 rounded-lg bg-cyan-500 text-slate-950">
              <Radio className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">ConnectionApp</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Zero-backend, static peripheral pairing knowledge base. Auto-detects visitor operating system for instant relevant setup guides.
          </p>
          <div className="flex items-center space-x-2 text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 w-fit">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Client-Side & Privacy Safe</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Peripherals</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onSelectCategory('speakers')} className="hover:text-cyan-400 transition-colors">
                Bluetooth Speakers & Audio
              </button>
            </li>
            <li>
              <button onClick={() => onSelectCategory('mouse')} className="hover:text-cyan-400 transition-colors">
                Mice (Bluetooth / USB / Dongle)
              </button>
            </li>
            <li>
              <button onClick={() => onSelectCategory('keyboard')} className="hover:text-cyan-400 transition-colors">
                Keyboards (Bluetooth / Dongle)
              </button>
            </li>
            <li>
              <button onClick={() => onSelectCategory('printer')} className="hover:text-cyan-400 transition-colors">
                Printers (Wi-Fi / AirPrint / USB)
              </button>
            </li>
          </ul>
        </div>

        {/* Interactive Features */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Interactive Tools</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => setActiveTab('troubleshoot')} className="hover:text-amber-400 transition-colors">
                Troubleshooting Wizard
              </button>
            </li>
            <li>
              <button onClick={onOpenDiagnostic} className="hover:text-emerald-400 transition-colors">
                Web Bluetooth Scanner
              </button>
            </li>
            <li>
              <button onClick={onOpenDiagnostic} className="hover:text-indigo-400 transition-colors">
                WebUSB Hardware Inspector
              </button>
            </li>
          </ul>
        </div>

        {/* Operating Systems */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Supported Platforms</h4>
          <p className="text-xs text-slate-400 leading-relaxed mb-2">
            Tailored pairing steps for Windows 10/11, macOS, Android, iOS / iPadOS, Linux (Ubuntu/Fedora/Arch), and ChromeOS.
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
        <div>
          © 2026 ConnectionApp. All rights reserved. Built for seamless peripheral connectivity.
        </div>
        <div className="flex items-center space-x-1">
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>Crafted with speed & precision for all hardware devices.</span>
        </div>
      </div>
    </footer>
  );
}
