import React, { useState, useEffect } from 'react';
import { 
  X, 
  Headphones, 
  Battery, 
  BatteryCharging, 
  ShieldCheck, 
  Volume2, 
  Radio, 
  Sliders, 
  Zap, 
  Search, 
  RotateCcw, 
  Check, 
  Activity, 
  Sparkles,
  Wifi,
  Bell,
  BellOff
} from 'lucide-react';
import { 
  getInitialTwsState, 
  playChannelToneTest, 
  startFindEarbudBeacon, 
  stopFindEarbudBeacon 
} from '../utils/twsDetector';

export default function TwsControlCenterModal({ device, isOpen, onClose }) {
  const [twsState, setTwsState] = useState(null);
  const [beaconActive, setBeaconActive] = useState(null); // 'left' | 'right' | null

  useEffect(() => {
    if (isOpen && device) {
      setTwsState(getInitialTwsState(device));
      setBeaconActive(null);
      stopFindEarbudBeacon();
    }
  }, [isOpen, device]);

  if (!isOpen || !device || !twsState) return null;

  // ANC mode change handler
  const handleSetAnc = (mode) => {
    setTwsState(prev => ({ ...prev, ancMode: mode }));
  };

  // EQ preset change handler
  const handleSetPreset = (preset) => {
    let newBands = [0, 0, 0, 0, 0];
    if (preset === 'bass') newBands = [6, 4, 0, 2, 4];
    if (preset === 'vocal') newBands = [-2, 1, 5, 3, 1];
    if (preset === 'treble') newBands = [-1, 0, 2, 5, 7];
    if (preset === 'balanced') newBands = [2, 1, 0, 1, 2];

    setTwsState(prev => ({
      ...prev,
      eqPreset: preset,
      eqBands: newBands
    }));
  };

  // Equalizer slider change handler
  const handleBandChange = (index, val) => {
    const updated = [...twsState.eqBands];
    updated[index] = Number(val);
    setTwsState(prev => ({
      ...prev,
      eqPreset: 'custom',
      eqBands: updated
    }));
  };

  // Toggle "Find My Earbuds" beacon
  const handleToggleBeacon = (earbud) => {
    if (beaconActive === earbud) {
      stopFindEarbudBeacon();
      setBeaconActive(null);
    } else {
      startFindEarbudBeacon(earbud);
      setBeaconActive(earbud);
    }
  };

  const handleClose = () => {
    stopFindEarbudBeacon();
    setBeaconActive(null);
    onClose();
  };

  const FREQ_LABELS = ['60Hz', '230Hz', '910Hz', '3.6kHz', '14kHz'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl glass-card p-5 sm:p-8 border border-cyan-500/40 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Top Right Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title Header */}
        <div className="flex items-center space-x-3.5 mb-6 relative z-10 pr-8">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/30 text-cyan-400 shadow-lg shadow-cyan-500/10">
            <Headphones className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2 flex-wrap gap-1">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {twsState.deviceName}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                TWS Hardware Detected
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                Live Telemetry Active
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Live battery telemetry, ANC noise cancellation, Web Audio EQ, and beacon locator for <span className="text-cyan-300 font-semibold">{twsState.deviceName}</span>
            </p>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-1 custom-scrollbar">

          {/* 1. Visual Earbuds & Battery Telemetry Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            
            {/* Left Earbud Card */}
            <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${beaconActive === 'left' ? 'bg-amber-950/40 border-amber-500 animate-pulse' : 'bg-slate-900/80 border-slate-800'}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs border border-cyan-500/30">
                      L
                    </span>
                    <div>
                      <span className="text-xs font-bold text-slate-200 block">Left Earbud</span>
                      <span className="text-[10px] text-slate-400 block line-clamp-1">{twsState.deviceName}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 flex items-center space-x-1">
                    <Battery className="w-4 h-4" />
                    <span>{twsState.leftBattery}%</span>
                  </span>
                </div>

                {/* Battery Progress Bar */}
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden mb-3">
                  <div className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full" style={{ width: `${twsState.leftBattery}%` }} />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 mt-2">
                <button
                  onClick={() => playChannelToneTest('left')}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-cyan-300 border border-cyan-500/20 transition-colors flex items-center justify-center space-x-1"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Test Audio</span>
                </button>

                <button
                  onClick={() => handleToggleBeacon('left')}
                  className={`py-1.5 px-2.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center space-x-1 ${beaconActive === 'left' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'}`}
                  title="Play locate beacon chime on Left earbud"
                >
                  <Bell className="w-3 h-3" />
                  <span>{beaconActive === 'left' ? 'Stop' : 'Locate'}</span>
                </button>
              </div>
            </div>

            {/* Right Earbud Card */}
            <div className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${beaconActive === 'right' ? 'bg-amber-950/40 border-amber-500 animate-pulse' : 'bg-slate-900/80 border-slate-800'}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs border border-indigo-500/30">
                      R
                    </span>
                    <div>
                      <span className="text-xs font-bold text-slate-200 block">Right Earbud</span>
                      <span className="text-[10px] text-slate-400 block line-clamp-1">{twsState.deviceName}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400 flex items-center space-x-1">
                    <Battery className="w-4 h-4" />
                    <span>{twsState.rightBattery}%</span>
                  </span>
                </div>

                {/* Battery Progress Bar */}
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden mb-3">
                  <div className="bg-gradient-to-r from-emerald-500 to-indigo-400 h-full rounded-full" style={{ width: `${twsState.rightBattery}%` }} />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 mt-2">
                <button
                  onClick={() => playChannelToneTest('right')}
                  className="flex-1 py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-indigo-300 border border-indigo-500/20 transition-colors flex items-center justify-center space-x-1"
                >
                  <Volume2 className="w-3 h-3" />
                  <span>Test Audio</span>
                </button>

                <button
                  onClick={() => handleToggleBeacon('right')}
                  className={`py-1.5 px-2.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center space-x-1 ${beaconActive === 'right' ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'}`}
                  title="Play locate beacon chime on Right earbud"
                >
                  <Bell className="w-3 h-3" />
                  <span>{beaconActive === 'right' ? 'Stop' : 'Locate'}</span>
                </button>
              </div>
            </div>

            {/* Charging Case Card */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-slate-200">Charging Case</span>
                  <span className="text-xs font-mono font-bold text-cyan-400 flex items-center space-x-1">
                    <BatteryCharging className="w-4 h-4 text-cyan-400" />
                    <span>{twsState.caseBattery}%</span>
                  </span>
                </div>

                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden mb-3">
                  <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${twsState.caseBattery}%` }} />
                </div>
              </div>

              <div className="text-[11px] text-slate-400 bg-slate-950/60 p-2 rounded-xl border border-slate-800/60 font-mono flex items-center justify-between">
                <span>Signal RSSI:</span>
                <span className="text-emerald-400 font-bold">{twsState.rssi} dBm (Optimal)</span>
              </div>
            </div>

          </div>

          {/* 2. ANC Noise Cancellation Control */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Active Noise Cancellation (ANC) Control</span>
            </h3>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleSetAnc('anc')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${twsState.ancMode === 'anc' ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20' : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700/60'}`}
              >
                <span>🛡️ Noise Cancelling</span>
              </button>

              <button
                onClick={() => handleSetAnc('ambient')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${twsState.ancMode === 'ambient' ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20' : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700/60'}`}
              >
                <span>👂 Transparent Mode</span>
              </button>

              <button
                onClick={() => handleSetAnc('off')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${twsState.ancMode === 'off' ? 'bg-slate-700 text-white border border-slate-600' : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700/60'}`}
              >
                <span>⭕ ANC Off</span>
              </button>
            </div>
          </div>

          {/* 3. Web Audio API Equalizer */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <span>Web Audio 5-Band Equalizer</span>
              </h3>

              {/* EQ Presets */}
              <div className="flex items-center space-x-1 overflow-x-auto pb-1 scrollbar-none">
                {['bass', 'vocal', 'treble', 'balanced'].map(p => (
                  <button
                    key={p}
                    onClick={() => handleSetPreset(p)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-colors ${twsState.eqPreset === p ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* EQ Frequency Sliders */}
            <div className="grid grid-cols-5 gap-3 pt-2">
              {twsState.eqBands.map((db, idx) => (
                <div key={idx} className="flex flex-col items-center space-y-2">
                  <span className="text-[11px] font-mono text-cyan-400 font-bold">
                    {db > 0 ? `+${db}` : db}dB
                  </span>
                  <input
                    type="range"
                    min="-12"
                    max="12"
                    step="1"
                    value={db}
                    onChange={(e) => handleBandChange(idx, e.target.value)}
                    className="h-24 w-2 accent-cyan-400 bg-slate-800 rounded-lg appearance-none cursor-pointer [writing-mode:vertical-lr] [direction:rtl]"
                  />
                  <span className="text-[10px] font-semibold text-slate-400">
                    {FREQ_LABELS[idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Codec & Latency Telemetry */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold">Active Codec:</span>
              <span className="text-cyan-300 font-mono font-bold">{twsState.codec}</span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold">Gaming Low-Latency (45ms):</span>
              <button
                onClick={() => setTwsState(prev => ({ ...prev, gamingMode: !prev.gamingMode }))}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${twsState.gamingMode ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
              >
                {twsState.gamingMode ? '⚡ Enabled' : 'Disabled'}
              </button>
            </div>
          </div>

        </div>

        {/* Modal Bottom Footer */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-end">
          <button
            onClick={handleClose}
            className="px-5 py-2.5 rounded-xl gradient-btn text-xs font-bold shadow-lg"
          >
            Close Control Center
          </button>
        </div>

      </div>
    </div>
  );
}
