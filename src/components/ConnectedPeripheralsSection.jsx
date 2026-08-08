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
  CheckCircle2, 
  RefreshCw, 
  ShieldCheck, 
  ChevronRight, 
  Radio, 
  Sparkles,
  Layers,
  Info,
  SlidersHorizontal,
  FileText,
  Headphones
} from 'lucide-react';
import { requestFullDeviceNamesPermission } from '../utils/peripheralDetector';
import PeripheralDetailModal from './PeripheralDetailModal';
import TwsControlCenterModal from './TwsControlCenterModal';

// Icon Map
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

// Define Device Categories for grouping
const DEVICE_CATEGORIES = [
  {
    id: 'audio-out',
    title: 'Speakers, Headphones & Audio Output',
    shortTitle: 'Audio Output',
    icon: Volume2,
    accentColor: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/30 text-cyan-400',
    badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    match: (p) => p.category === 'speakers' && (p.type.includes('Output') || p.type.includes('Headphones'))
  },
  {
    id: 'audio-in',
    title: 'Microphones & Audio Input',
    shortTitle: 'Microphones',
    icon: Mic,
    accentColor: 'from-teal-500/20 to-emerald-500/10 border-teal-500/30 text-teal-400',
    badge: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    match: (p) => p.type.includes('Microphone') || p.type.includes('Input')
  },
  {
    id: 'mouse',
    title: 'Mice & Pointing Devices',
    shortTitle: 'Mice',
    icon: Mouse,
    accentColor: 'from-blue-500/20 to-indigo-500/10 border-blue-500/30 text-blue-400',
    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    match: (p) => p.category === 'mouse'
  },
  {
    id: 'keyboard',
    title: 'Keyboards & Typing Input',
    shortTitle: 'Keyboards',
    icon: Keyboard,
    accentColor: 'from-purple-500/20 to-indigo-500/10 border-purple-500/30 text-purple-400',
    badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    match: (p) => p.category === 'keyboard'
  },
  {
    id: 'gamepad',
    title: 'Game Controllers & Gamepads',
    shortTitle: 'Gamepads',
    icon: Gamepad2,
    accentColor: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30 text-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    match: (p) => p.category === 'gamepad'
  },
  {
    id: 'camera',
    title: 'Webcams & Cameras',
    shortTitle: 'Cameras',
    icon: Camera,
    accentColor: 'from-indigo-500/20 to-purple-500/10 border-indigo-500/30 text-indigo-400',
    badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    match: (p) => p.category === 'camera'
  },
  {
    id: 'printer',
    title: 'Printers & Network Interfaces',
    shortTitle: 'Printers & Network',
    icon: Printer,
    accentColor: 'from-amber-500/20 to-orange-500/10 border-amber-500/30 text-amber-400',
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    match: (p) => p.category === 'printer'
  }
];

export default function ConnectedPeripheralsSection({
  peripherals = [],
  isScanning = false,
  onRefresh = () => {},
  onSelectGuide = () => {},
  onOpenDiagnostic = () => {}
}) {
  const [requestingPermission, setRequestingPermission] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [selectedFilterCategory, setSelectedFilterCategory] = useState('all');
  const [activeDeviceModal, setActiveDeviceModal] = useState(null);
  const [activeTwsModalDevice, setActiveTwsModalDevice] = useState(null);

  const handleUnlockNames = async () => {
    setRequestingPermission(true);
    try {
      const granted = await requestFullDeviceNamesPermission();
      setPermissionGranted(granted);
      if (granted) {
        onRefresh();
      }
    } catch (err) {
      console.warn('Unlock names error:', err);
    } finally {
      setRequestingPermission(false);
    }
  };

  // Strictly filter out any disconnected / offline peripherals
  const activeConnectedPeripherals = peripherals.filter(p => {
    if (!p || !p.status) return false;
    const s = p.status.toLowerCase();
    return !s.includes('offline') && !s.includes('disconnected') && !s.includes('not connected');
  });

  const hasGenericNames = activeConnectedPeripherals.some(p => p.hasPermission === false);

  // Group peripherals into defined categories
  const groupedCategories = DEVICE_CATEGORIES.map((cat) => {
    const matchedItems = activeConnectedPeripherals.filter(p => cat.match(p));
    return {
      ...cat,
      items: matchedItems
    };
  }).filter(cat => cat.items.length > 0);

  // Unmatched items fallback (if any)
  const matchedIds = new Set(groupedCategories.flatMap(cat => cat.items.map(p => p.id)));
  const remainingItems = activeConnectedPeripherals.filter(p => !matchedIds.has(p.id));

  if (remainingItems.length > 0) {
    groupedCategories.push({
      id: 'other',
      title: 'Other Peripherals & USB Hardware',
      shortTitle: 'Other Hardware',
      icon: Cpu,
      accentColor: 'from-slate-800 to-slate-900 border-slate-700 text-slate-300',
      badge: 'bg-slate-800 text-slate-300 border-slate-700',
      items: remainingItems
    });
  }

  // Filtered list based on tab selection
  const categoriesToDisplay = selectedFilterCategory === 'all'
    ? groupedCategories
    : groupedCategories.filter(cat => cat.id === selectedFilterCategory);

  return (
    <section className="mb-10">
      
      {/* Section Container Card */}
      <div className="glass-card p-4 sm:p-6 border-emerald-500/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        {/* Main Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
          
          <div className="flex items-center space-x-3.5">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/10">
              <Radio className="w-6 h-6 animate-pulse text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Auto-Detected Peripherals
                </h2>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 pulse-badge">
                  {activeConnectedPeripherals.length} Connected
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Detailed hardware specifications categorized by peripheral type
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 self-start sm:self-auto">
            {hasGenericNames && !permissionGranted && (
              <button
                onClick={handleUnlockNames}
                disabled={requestingPermission}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300 border border-emerald-500/30 transition-all shadow-sm disabled:opacity-50"
                title="Prompt for browser device name permission"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{requestingPermission ? 'Requesting...' : 'Reveal Full Model Names'}</span>
              </button>
            )}

            <button
              onClick={onRefresh}
              disabled={isScanning}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-all hover:border-slate-600 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Scanning...' : 'Re-Scan Hardware'}</span>
            </button>
          </div>

        </div>

        {/* Category Filter Tabs */}
        {groupedCategories.length > 1 && (
          <div className="flex items-center space-x-2 overflow-x-auto pb-3 mb-6 scrollbar-none border-b border-slate-800/80">
            <button
              onClick={() => setSelectedFilterCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilterCategory === 'all'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                  : 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-slate-700/60'
              }`}
            >
              All Categories ({activeConnectedPeripherals.length})
            </button>

            {groupedCategories.map((cat) => {
              const CatIcon = cat.icon;
              const isSelected = selectedFilterCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedFilterCategory(cat.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                      : 'bg-slate-800/60 text-slate-400 hover:text-slate-200 border border-slate-700/60'
                  }`}
                >
                  <CatIcon className="w-3.5 h-3.5" />
                  <span>{cat.shortTitle} ({cat.items.length})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {activeConnectedPeripherals.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-slate-800">
            <Radio className="w-8 h-8 text-cyan-400 mx-auto mb-2 animate-pulse" />
            <p className="text-sm font-bold text-slate-200">No Active Peripherals Currently Detected</p>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              Connect a Bluetooth speaker, headphones, USB printer, or gamepad to your system. Browser hardware APIs query your live connected devices in real time.
            </p>

            <div className="flex items-center justify-center space-x-3 mt-4 flex-wrap gap-2">
              <button
                onClick={handleUnlockNames}
                disabled={requestingPermission}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-emerald-400 border border-emerald-500/30 transition-all flex items-center space-x-1.5"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Reveal Hardware Model Names</span>
              </button>

              <button
                onClick={onOpenDiagnostic}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-300 border border-cyan-500/30 transition-all flex items-center space-x-1.5"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Pair Bluetooth / USB Device</span>
              </button>
            </div>
          </div>
        ) : (
          /* Categorized Hardware Lists */
          <div className="space-y-6 relative z-10">
            {categoriesToDisplay.map((catGroup) => {
              const GroupIcon = catGroup.icon;

              return (
                <div 
                  key={catGroup.id}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 shadow-md"
                >
                  {/* Category Group Header */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/80">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-xl bg-gradient-to-br ${catGroup.accentColor} border`}>
                        <GroupIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white tracking-tight">
                          {catGroup.title}
                        </h3>
                        <p className="text-[11px] text-slate-400">
                          {catGroup.items.length} {catGroup.items.length === 1 ? 'device' : 'devices'} detected
                        </p>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${catGroup.badge}`}>
                      {catGroup.items.length} Active
                    </span>
                  </div>

                  {/* Category Detailed Items List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {catGroup.items.map((item) => {
                      const DeviceIcon = ICON_MAP[item.icon] || Cpu;
                      const detailEntries = Object.entries(item.details || {}).slice(0, 4);

                      return (
                        <div
                          key={item.id}
                          className="group p-4 rounded-xl bg-slate-950/80 hover:bg-slate-950 border border-slate-800/90 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                        >
                          <div>
                            {/* Device Top Bar */}
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex items-center space-x-2.5">
                                <div className="p-2 rounded-lg bg-slate-800 text-cyan-400 group-hover:text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                                  <DeviceIcon className="w-4 h-4" />
                                </div>
                                <div>
                                  <h4 className="font-bold text-slate-100 text-sm group-hover:text-emerald-300 transition-colors line-clamp-1">
                                    {item.name}
                                  </h4>
                                  <span className="text-[10px] text-slate-400">
                                    {item.type}
                                  </span>
                                </div>
                              </div>

                              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                <span>{item.status}</span>
                              </span>
                            </div>

                            {/* Detailed Hardware Specs Key-Value Table */}
                            <div className="my-3 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/80 text-[11px] font-mono space-y-1">
                              <div className="flex justify-between items-center text-[10px] text-slate-500 font-sans border-b border-slate-800 pb-1 mb-1">
                                <span className="font-semibold uppercase tracking-wider">Property</span>
                                <span className="font-semibold uppercase tracking-wider">Specification</span>
                              </div>

                              {detailEntries.map(([k, v]) => (
                                <div key={k} className="flex justify-between items-center text-[11px] gap-2">
                                  <span className="text-slate-400 font-sans truncate">{k}:</span>
                                  <span className="text-cyan-300 font-bold truncate max-w-[170px] text-right">{String(v)}</span>
                                </div>
                              ))}
                            </div>

                          </div>

                          {/* Action Bar */}
                          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
                            <button
                              onClick={() => setActiveDeviceModal(item)}
                              className="flex items-center space-x-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20"
                            >
                              <Info className="w-3.5 h-3.5" />
                              <span>Full Specs</span>
                            </button>

                            {/* TWS Control Center Button for Audio Peripherals */}
                            {(item.category === 'speakers' || item.type.includes('Audio')) && (
                              <button
                                onClick={() => setActiveTwsModalDevice(item)}
                                className="flex items-center space-x-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/30"
                                title={`Monitor & Control ${item.name}`}
                              >
                                <Headphones className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                                <span>TWS Control ({item.name})</span>
                              </button>
                            )}

                            <button
                              onClick={onOpenDiagnostic}
                              className="flex items-center space-x-1 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Diagnostics</span>
                            </button>
                          </div>

                        </div>
                      );
                    })}
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Detailed Technical Specs Inspection Modal */}
      <PeripheralDetailModal
        device={activeDeviceModal}
        isOpen={!!activeDeviceModal}
        onClose={() => setActiveDeviceModal(null)}
        onSelectGuide={onSelectGuide}
        onOpenDiagnostic={onOpenDiagnostic}
      />

      {/* TWS Earbuds Live Control & Telemetry Center Modal */}
      <TwsControlCenterModal
        device={activeTwsModalDevice}
        isOpen={!!activeTwsModalDevice}
        onClose={() => setActiveTwsModalDevice(null)}
      />

    </section>
  );
}
