import React, { useState, useEffect } from 'react';
import { detectOS } from './utils/osDetector';
import { detectConnectedPeripherals, subscribePeripheralChanges } from './utils/peripheralDetector';
import Header from './components/Header';
import OSAutoBanner from './components/OSAutoBanner';
import ConnectedPeripheralsSection from './components/ConnectedPeripheralsSection';
import DiagnosticTool from './components/DiagnosticTool';
import SearchModal from './components/SearchModal';

export default function App() {
  // Detected OS
  const [detectedOS, setDetectedOS] = useState({ os: 'windows', name: 'Windows 11 / 10', icon: 'windows' });
  const [userOS, setUserOS] = useState('windows');
  
  // Auto-Detected Peripherals State
  const [peripherals, setPeripherals] = useState([]);
  const [isScanningPeripherals, setIsScanningPeripherals] = useState(true);

  // Theme & Navigation
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'guide', 'troubleshoot'
  const [selectedGuideKey, setSelectedGuideKey] = useState('speakers-bluetooth');

  // Modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);

  // Auto-detect OS on mount
  useEffect(() => {
    const det = detectOS();
    setDetectedOS(det);
    setUserOS(det.os);
  }, []);

  // Run initial peripheral scan and setup live event listener
  const scanPeripherals = async () => {
    setIsScanningPeripherals(true);
    try {
      const list = await detectConnectedPeripherals();
      setPeripherals(list);
    } catch (err) {
      console.warn('Peripheral scan failed:', err);
    } finally {
      setIsScanningPeripherals(false);
    }
  };

  useEffect(() => {
    scanPeripherals();
    // Subscribe to plug & play hardware events
    const unsubscribe = subscribePeripheralChanges((updatedList) => {
      setPeripherals(updatedList);
    });
    return () => unsubscribe();
  }, []);

  // Update theme class on HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  const handleSelectGuide = (guideKey) => {
    setSelectedGuideKey(guideKey);
    setActiveTab('guide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (catId) => {
    // Default guide for category
    let key = `${catId}-bluetooth`;
    if (catId === 'printer') key = 'printer-wifi';
    handleSelectGuide(key);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      
      {/* Header Bar */}
      <Header
        detectedOS={detectedOS}
        userOS={userOS}
        setUserOS={setUserOS}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenSearch={() => setSearchOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
        peripheralCount={peripherals.length}
      />

      {/* Auto-Detected OS Banner */}
      <OSAutoBanner
        userOS={userOS}
        setUserOS={setUserOS}
        detectedOS={detectedOS}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        <ConnectedPeripheralsSection
          peripherals={peripherals}
          isScanning={isScanningPeripherals}
          onRefresh={scanPeripherals}
          onOpenDiagnostic={() => setDiagnosticOpen(true)}
        />
      </main>

      {/* Diagnostic & Search Modals */}
      <DiagnosticTool
        isOpen={diagnosticOpen}
        onClose={() => setDiagnosticOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenDiagnostic={() => setDiagnosticOpen(true)}
      />

    </div>
  );
}
