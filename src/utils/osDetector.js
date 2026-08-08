/**
 * Utility to auto-detect visitor's Operating System / Platform.
 * Uses navigator.userAgentData if available, fallback to navigator.userAgent parsing.
 */
export function detectOS() {
  if (typeof window === 'undefined') return { os: 'windows', name: 'Windows 11 / 10', icon: 'windows' };

  const ua = navigator.userAgent || navigator.vendor || window.opera || '';
  const platform = navigator.platform || '';

  // Check userAgentData if modern browser
  if (navigator.userAgentData && navigator.userAgentData.platform) {
    const p = navigator.userAgentData.platform.toLowerCase();
    if (p.includes('win')) return { os: 'windows', name: 'Windows 11 / 10', icon: 'windows' };
    if (p.includes('mac')) return { os: 'mac', name: 'macOS', icon: 'apple' };
    if (p.includes('android')) return { os: 'android', name: 'Android', icon: 'smartphone' };
    if (p.includes('ios') || p.includes('iphone') || p.includes('ipad')) return { os: 'ios', name: 'iOS / iPadOS', icon: 'tablet' };
    if (p.includes('cros') || p.includes('chrome os')) return { os: 'chromeos', name: 'ChromeOS', icon: 'laptop' };
    if (p.includes('linux')) return { os: 'linux', name: 'Linux', icon: 'terminal' };
  }

  // Fallback string matching
  if (/android/i.test(ua)) {
    return { os: 'android', name: 'Android', icon: 'smartphone' };
  }

  if (/iPad|iPhone|iPod/.test(ua) || (platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    return { os: 'ios', name: 'iOS / iPadOS', icon: 'tablet' };
  }

  if (/Macintosh|Mac OS X|MacPPC|MacIntel/.test(ua)) {
    return { os: 'mac', name: 'macOS', icon: 'apple' };
  }

  if (/CrOS/.test(ua)) {
    return { os: 'chromeos', name: 'ChromeOS', icon: 'laptop' };
  }

  if (/Linux|X11/.test(ua)) {
    return { os: 'linux', name: 'Linux', icon: 'terminal' };
  }

  if (/Win32|Win64|Windows|WinCE/.test(ua)) {
    return { os: 'windows', name: 'Windows 11 / 10', icon: 'windows' };
  }

  // Default to Windows
  return { os: 'windows', name: 'Windows 11 / 10', icon: 'windows' };
}

export const PLATFORMS = [
  { id: 'windows', name: 'Windows 10/11', badge: 'Popular', iconName: 'Monitor' },
  { id: 'mac', name: 'macOS', badge: 'Apple', iconName: 'Apple' },
  { id: 'android', name: 'Android', badge: 'Mobile', iconName: 'Smartphone' },
  { id: 'ios', name: 'iOS / iPadOS', badge: 'Mobile', iconName: 'Tablet' },
  { id: 'linux', name: 'Linux (Ubuntu/Fedora)', badge: 'Power User', iconName: 'Terminal' },
  { id: 'chromeos', name: 'ChromeOS', badge: 'Chromebook', iconName: 'Laptop' }
];
