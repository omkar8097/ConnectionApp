import React, { useState } from 'react';
import { 
  isWebBluetoothSupported, 
  isWebUSBSupported, 
  requestBluetoothDevice, 
  requestUSBDevice 
} from '../utils/webBluetooth';
import { Cpu, Bluetooth, Usb, X, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';

export default function DiagnosticTool({ isOpen, onClose }) {
  const [scanning, setScanning] = useState(false);
  const [deviceResult, setDeviceResult] = useState(null);
  const [usbResult, setUsbResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  if (!isOpen) return null;

  const hasBluetooth = isWebBluetoothSupported();
  const hasUSB = isWebUSBSupported();

  const handleScanBluetooth = async () => {
    setScanning(true);
    setErrorMsg(null);
    setDeviceResult(null);

    try {
      const res = await requestBluetoothDevice();
      if (res.success) {
        setDeviceResult(res);
      } else if (res.cancelled) {
        setErrorMsg(res.message);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Bluetooth scan failed.');
    } finally {
      setScanning(false);
    }
  };

  const handleScanUSB = async () => {
    setScanning(true);
    setErrorMsg(null);
    setUsbResult(null);

    try {
      const res = await requestUSBDevice();
      if (res.success) {
        setUsbResult(res);
      } else if (res.cancelled) {
        setErrorMsg(res.message);
      }
    } catch (err) {
      setErrorMsg(err.message || 'USB request failed.');
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl glass-card p-4 sm:p-8 border border-emerald-500/30 shadow-2xl max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Live Hardware Diagnostic Tool</h3>
            <p className="text-xs text-slate-400">Test Web Bluetooth API & WebUSB direct hardware scanning in browser</p>
          </div>
        </div>

        {/* Browser Capability Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          
          {/* Bluetooth card */}
          <div className={`p-4 rounded-xl border ${hasBluetooth ? 'bg-slate-900/80 border-slate-800' : 'bg-rose-950/20 border-rose-500/30'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center space-x-1.5 text-xs font-bold text-slate-200">
                <Bluetooth className="w-4 h-4 text-cyan-400" />
                <span>Web Bluetooth API</span>
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${hasBluetooth ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400'}`}>
                {hasBluetooth ? 'Supported' : 'Unsupported'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mb-3">
              {hasBluetooth ? 'Your browser can directly prompt and pair nearby Bluetooth peripherals.' : 'Requires Google Chrome, Microsoft Edge, or Opera on Windows, Android, or macOS.'}
            </p>
            {hasBluetooth && (
              <button
                onClick={handleScanBluetooth}
                disabled={scanning}
                className="w-full flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
                <span>{scanning ? 'Scanning...' : 'Scan Nearby Bluetooth'}</span>
              </button>
            )}
          </div>

          {/* USB card */}
          <div className={`p-4 rounded-xl border ${hasUSB ? 'bg-slate-900/80 border-slate-800' : 'bg-rose-950/20 border-rose-500/30'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center space-x-1.5 text-xs font-bold text-slate-200">
                <Usb className="w-4 h-4 text-indigo-400" />
                <span>WebUSB API</span>
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${hasUSB ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400'}`}>
                {hasUSB ? 'Supported' : 'Unsupported'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mb-3">
              {hasUSB ? 'Inspect connected USB devices, Vendor IDs, and Product IDs.' : 'WebUSB is disabled or unavailable in this browser.'}
            </p>
            {hasUSB && (
              <button
                onClick={handleScanUSB}
                disabled={scanning}
                className="w-full flex items-center justify-center space-x-1.5 px-3 py-2 rounded-lg bg-indigo-500 text-white font-bold text-xs hover:bg-indigo-400 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
                <span>{scanning ? 'Inspecting...' : 'Inspect USB Device'}</span>
              </button>
            )}
          </div>

        </div>

        {/* Diagnostic Results Output */}
        {deviceResult && (
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 mb-4">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-1">
              <CheckCircle className="w-4 h-4" />
              <span>Bluetooth Hardware Detected Successfully!</span>
            </div>
            <div className="text-xs text-slate-300 font-mono space-y-1 mt-2">
              <div>Device Name: <span className="text-cyan-300 font-bold">{deviceResult.name}</span></div>
              <div>Device ID: <span className="text-slate-400">{deviceResult.id}</span></div>
            </div>
          </div>
        )}

        {usbResult && (
          <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/30 mb-4">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm mb-1">
              <CheckCircle className="w-4 h-4" />
              <span>USB Peripheral Recognized</span>
            </div>
            <div className="text-xs text-slate-300 font-mono space-y-1 mt-2">
              <div>Product: <span className="text-indigo-300 font-bold">{usbResult.productName}</span></div>
              <div>Vendor ID: <span className="text-slate-400">{usbResult.vendorId}</span> | Product ID: <span className="text-slate-400">{usbResult.productId}</span></div>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/30 text-xs text-rose-300 flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

      </div>
    </div>
  );
}
