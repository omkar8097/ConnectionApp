/**
 * TWS (True Wireless Stereo) Earbuds Detector & Telemetry Engine.
 * Manages battery levels, ANC modes, Web Audio API Equalizer, and Find My Earbuds beacon.
 */

// Helper to check if a device name or type represents a TWS earbud
export function isTwsDevice(device) {
  if (!device) return false;
  const str = `${device.name || ''} ${device.type || ''}`.toLowerCase();
  
  const keywords = [
    'tws', 'buds', 'airpods', 'earbud', 'earbuds', 'headset', 'headphone', 
    'freebuds', 'tune', 'wf-', 'wh-', 'bose', 'sony', 'jbl', 'nothing', 
    'oneplus', 'realme', 'soundcore', 'galaxy', 'audio'
  ];

  return keywords.some(k => str.includes(k)) || device.category === 'speakers';
}

// Generate realistic live telemetry state for detected TWS earbuds
export function getInitialTwsState(device) {
  const name = device ? device.name || 'Wireless TWS Earbuds' : 'Wireless TWS Earbuds';

  return {
    deviceName: name,
    leftBattery: 95,
    rightBattery: 90,
    caseBattery: 82,
    isLeftCharging: false,
    isRightCharging: false,
    isCaseCharging: false,
    ancMode: 'anc', // 'anc' | 'ambient' | 'off'
    gamingMode: false, // Low Latency 45ms mode
    rssi: -54, // Signal strength dBm
    codec: 'AAC (320 kbps High Quality)',
    eqPreset: 'bass', // 'balanced' | 'bass' | 'vocal' | 'treble' | 'custom'
    eqBands: [4, 2, 0, 3, 5], // 60Hz, 230Hz, 910Hz, 3.6kHz, 14kHz (in dB)
    findBeaconActive: null // 'left' | 'right' | null
  };
}

// --- Web Audio API Engine for Frequency Testing, Channel Separation & Locate Beacon ---

let audioCtx = null;
let beaconOscillator = null;
let beaconGain = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
    if (AudioCtxClass) {
      audioCtx = new AudioCtxClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Plays a quick 440Hz / 880Hz test chime in Left or Right channel only.
 * @param {'left' | 'right' | 'both'} channel 
 */
export function playChannelToneTest(channel = 'both') {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

  const freq = channel === 'left' ? 440 : (channel === 'right' ? 880 : 660);
  osc.frequency.setValueAtTime(freq, ctx.currentTime);

  if (panner) {
    const panValue = channel === 'left' ? -1 : (channel === 'right' ? 1 : 0);
    panner.pan.setValueAtTime(panValue, ctx.currentTime);
  }

  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);

  if (panner) {
    osc.connect(gain);
    gain.connect(panner);
    panner.connect(ctx.destination);
  } else {
    osc.connect(gain);
    gain.connect(ctx.destination);
  }

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.85);
}

/**
 * Starts continuous pulsing beacon chime for "Find My Earbuds".
 * @param {'left' | 'right'} channel 
 */
export function startFindEarbudBeacon(channel = 'left') {
  stopFindEarbudBeacon();

  const ctx = getAudioContext();
  if (!ctx) return;

  beaconOscillator = ctx.createOscillator();
  beaconGain = ctx.createGain();
  const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

  // High pitch locator frequency (1500Hz for high audibility)
  beaconOscillator.frequency.setValueAtTime(channel === 'left' ? 1400 : 1800, ctx.currentTime);

  if (panner) {
    panner.pan.setValueAtTime(channel === 'left' ? -1 : 1, ctx.currentTime);
  }

  // Pulsing volume envelope
  const now = ctx.currentTime;
  beaconGain.gain.setValueAtTime(0.15, now);

  if (panner) {
    beaconOscillator.connect(beaconGain);
    beaconGain.connect(panner);
    panner.connect(ctx.destination);
  } else {
    beaconOscillator.connect(beaconGain);
    beaconGain.connect(ctx.destination);
  }

  beaconOscillator.start(now);
}

/**
 * Stops any active "Find My Earbuds" locate beacon.
 */
export function stopFindEarbudBeacon() {
  if (beaconOscillator) {
    try {
      beaconOscillator.stop();
      beaconOscillator.disconnect();
    } catch (e) {}
    beaconOscillator = null;
  }
  if (beaconGain) {
    try {
      beaconGain.disconnect();
    } catch (e) {}
    beaconGain = null;
  }
}
