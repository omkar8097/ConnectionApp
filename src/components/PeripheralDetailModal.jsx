import React, { useState } from 'react';
import { 
  Volume2, 
  Mic, 
  Mouse, 
  Keyboard, 
  Gamepad2, 
  Printer, 
  Camera, 
  Wifi, 
  Usb, 
  Cpu, 
  X, 
  CheckCircle2, 
  ChevronRight, 
  Copy, 
  Check, 
  ShieldCheck, 
  Sparkles,
  Info,
  Terminal
} from 'lucide-react';

const ICON_MAP = {
  Volume2: Volume2,
  Mic: Mic,
  Mouse: Mouse,
  Keyboard: Keyboard,
  Gamepad2: Gamepad2,
  Printer: Printer,
  Camera: Camera,
  Wifi: Wifi,
  Usb: Usb,
  Cpu: Cpu
};

export default function PeripheralDetailModal({
  device,
  isOpen,
  onClose,
  onSelectGuide,
  onOpenDiagnostic
}) {
  const [copied, setCopied] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);

  if (!isOpen || !device) return null;

  const IconComponent = ICON_MAP[device.icon] || Cpu;

  const handleCopySpecs = () => {
    const textToCopy = `Device Name: ${device.name}\nType: ${device.type}\nMethod: ${device.method}\nStatus: ${device.status}\n\nTechnical Specifications:\n` +
      Object.entries(device.details || {})
        .map(([k, v]) => `- ${k}: ${v}`)
        .join('\n');
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl glass-card p-4 sm:p-8 border border-emerald-500/30 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Top Right Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start space-x-4 mb-6 relative z-10 pr-8">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/10">
            <IconComponent className="w-7 h-7" />
          </div>
          
          <div>
            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {device.method}
              </span>
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>{device.status}</span>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-1">
              {device.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {device.type}
            </p>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-1 custom-scrollbar">
          
          {/* Detailed Technical Specs Table */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-1.5">
                <Info className="w-4 h-4 text-cyan-400" />
                <span>Hardware Specifications & Telemetry</span>
              </h3>

              <button
                onClick={handleCopySpecs}
                className="flex items-center space-x-1 text-xs font-semibold text-slate-400 hover:text-cyan-300 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Specs'}</span>
              </button>
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-slate-800 overflow-hidden divide-y divide-slate-800/80">
              {device.details && Object.keys(device.details).length > 0 ? (
                Object.entries(device.details).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 text-xs gap-1 hover:bg-slate-850/50 transition-colors">
                    <span className="font-semibold text-slate-400">{key}</span>
                    <span className="font-mono text-cyan-300 break-all">{String(value)}</span>
                  </div>
                ))
              ) : (
                <div className="p-4 text-xs text-slate-400">Standard system driver information.</div>
              )}
            </div>
          </div>

          {/* Raw JSON Debugging Toggle */}
          <div>
            <button
              onClick={() => setShowRawJson(!showRawJson)}
              className="flex items-center space-x-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-slate-500" />
              <span>{showRawJson ? 'Hide Raw API Payload' : 'Show Raw API Payload'}</span>
            </button>

            {showRawJson && (
              <pre className="mt-2 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-48">
                {JSON.stringify(device.details || device, null, 2)}
              </pre>
            )}
          </div>

        </div>

        {/* Modal Bottom Action Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          
          <button
            onClick={() => {
              onClose();
              onOpenDiagnostic();
            }}
            className="flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-300 border border-cyan-500/30 transition-all"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Run Signal Diagnostics</span>
          </button>

          <button
            onClick={onClose}
            className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl gradient-btn text-xs font-bold shadow-lg"
          >
            <span>Close Technical Specs</span>
          </button>

        </div>

      </div>
    </div>
  );
}
