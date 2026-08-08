/**
 * Real-time Connected Peripheral Auto-Detector Utility.
 * Strictly queries live hardware devices connected to the system using native browser APIs.
 * NO HARDCODED OR DUMMY DEVICE INFORMATION IS USED.
 */

/**
 * Scans all currently connected hardware peripherals in real-time.
 * Returns ONLY genuine live devices reported directly by browser hardware APIs.
 */
export async function detectConnectedPeripherals() {
  const peripherals = [];

  if (typeof window === 'undefined') return peripherals;

  // 1. Live Audio Output, Audio Input & Webcams via MediaDevices API
  if (navigator.mediaDevices && typeof navigator.mediaDevices.enumerateDevices === 'function') {
    try {
      const liveMediaDevices = await navigator.mediaDevices.enumerateDevices();
      let outputIdx = 0;
      let inputIdx = 0;
      let cameraIdx = 0;

      liveMediaDevices.forEach((dev) => {
        // Omit unassigned or invalid device entries
        if (!dev || !dev.kind) return;

        const rawLabel = (dev.label || '').trim();
        const hasPermission = rawLabel.length > 0;
        const deviceId = dev.deviceId || '';
        const isDefault = deviceId === 'default' || deviceId === 'communications';

        if (dev.kind === 'audiooutput') {
          outputIdx++;
          const name = hasPermission 
            ? rawLabel 
            : (isDefault ? 'System Default Audio Output' : `Audio Output Hardware #${outputIdx}`);

          peripherals.push({
            id: `media-audioout-${deviceId || outputIdx}`,
            name: isDefault && hasPermission ? `${name} (Default)` : name,
            category: 'speakers',
            type: 'Audio Output / Speaker / Headphones',
            method: 'MediaDevices API',
            icon: 'Volume2',
            status: 'Connected',
            guideKey: 'speakers-bluetooth',
            rawDevice: dev,
            hasPermission,
            details: {
              'Hardware Model': name,
              'Device ID': deviceId || `audio-out-${outputIdx}`,
              'Group Cluster ID': dev.groupId || 'N/A',
              'Subsystem Kind': 'Audio Output',
              'Primary System Output': isDefault ? 'Yes' : 'No',
              'Model Name Status': hasPermission ? 'Live Hardware Model Revealed' : 'Browser Privacy Mask (Permission Required)'
            }
          });
        } else if (dev.kind === 'audioinput') {
          inputIdx++;
          const name = hasPermission 
            ? rawLabel 
            : (isDefault ? 'System Default Microphone' : `Microphone Input Hardware #${inputIdx}`);

          peripherals.push({
            id: `media-audioin-${deviceId || inputIdx}`,
            name: isDefault && hasPermission ? `${name} (Default)` : name,
            category: 'speakers',
            type: 'Microphone / Audio Input',
            method: 'MediaDevices API',
            icon: 'Mic',
            status: 'Connected',
            guideKey: 'speakers-bluetooth',
            rawDevice: dev,
            hasPermission,
            details: {
              'Hardware Model': name,
              'Device ID': deviceId || `audio-in-${inputIdx}`,
              'Group Cluster ID': dev.groupId || 'N/A',
              'Subsystem Kind': 'Audio Input / Microphone',
              'Primary System Input': isDefault ? 'Yes' : 'No',
              'Model Name Status': hasPermission ? 'Live Hardware Model Revealed' : 'Browser Privacy Mask (Permission Required)'
            }
          });
        } else if (dev.kind === 'videoinput') {
          cameraIdx++;
          const name = hasPermission 
            ? rawLabel 
            : `Webcam / Camera Hardware #${cameraIdx}`;

          peripherals.push({
            id: `media-videoin-${deviceId || cameraIdx}`,
            name,
            category: 'camera',
            type: 'Webcam / Video Capture',
            method: 'MediaDevices API',
            icon: 'Camera',
            status: 'Connected',
            guideKey: 'speakers-bluetooth',
            rawDevice: dev,
            hasPermission,
            details: {
              'Hardware Model': name,
              'Device ID': deviceId || `video-in-${cameraIdx}`,
              'Group Cluster ID': dev.groupId || 'N/A',
              'Subsystem Kind': 'Video Input / Webcam',
              'Model Name Status': hasPermission ? 'Live Hardware Model Revealed' : 'Browser Privacy Mask (Permission Required)'
            }
          });
        }
      });
    } catch (err) {
      console.warn('MediaDevices enumerateDevices scan error:', err);
    }
  }

  // 2. Live Game Controllers via Gamepad API
  if (typeof navigator.getGamepads === 'function') {
    try {
      const liveGamepads = navigator.getGamepads();
      if (liveGamepads) {
        Array.from(liveGamepads).forEach((gp, idx) => {
          if (gp && gp.connected === true) {
            const btnCount = gp.buttons ? gp.buttons.length : 0;
            const axesCount = gp.axes ? gp.axes.length : 0;
            const hasHaptics = !!gp.vibrationActuator;
            const controllerName = (gp.id || '').trim() || `Connected Gamepad #${idx + 1}`;

            peripherals.push({
              id: `live-gamepad-${gp.index}`,
              name: controllerName,
              category: 'gamepad',
              type: 'Game Controller / Gamepad',
              method: 'Gamepad API',
              icon: 'Gamepad2',
              status: `Connected (${btnCount} Buttons)`,
              guideKey: 'mouse-dongle',
              rawDevice: gp,
              hasPermission: true,
              details: {
                'Controller Name': controllerName,
                'Gamepad Port Index': `Index #${gp.index}`,
                'Total Buttons': `${btnCount} Digital/Analog Buttons`,
                'Analog Axes': `${axesCount} Thumbstick Axes`,
                'Mapping Standard': gp.mapping ? gp.mapping.toUpperCase() : 'Standard Gamepad',
                'Vibration Haptics': hasHaptics ? 'Dual-Rumble Supported' : 'None',
                'Live Telemetry Timestamp': `${Math.round(gp.timestamp)} ms`
              }
            });
          }
        });
      }
    } catch (err) {
      console.warn('Gamepad API scan error:', err);
    }
  }

  // 3. Live WebUSB Peripherals
  if (navigator.usb && typeof navigator.usb.getDevices === 'function') {
    try {
      const liveUsbDevices = await navigator.usb.getDevices();
      liveUsbDevices.forEach((usbDev, idx) => {
        if (!usbDev) return;

        const prodName = (usbDev.productName || '').trim();
        const mfgName = (usbDev.manufacturerName || '').trim();
        const vendorHex = '0x' + usbDev.vendorId.toString(16).padStart(4, '0');
        const productHex = '0x' + usbDev.productId.toString(16).padStart(4, '0');
        const isPrinter = prodName.toLowerCase().includes('print') || prodName.toLowerCase().includes('hp') || prodName.toLowerCase().includes('epson') || prodName.toLowerCase().includes('canon');

        const displayName = prodName || (mfgName ? `${mfgName} USB Device` : `USB Device (${vendorHex}:${productHex})`);

        peripherals.push({
          id: `live-webusb-${usbDev.serialNumber || idx}`,
          name: displayName,
          category: isPrinter ? 'printer' : 'mouse',
          type: isPrinter ? 'USB Printer' : 'USB Hardware Peripheral',
          method: 'WebUSB API',
          icon: isPrinter ? 'Printer' : 'Usb',
          status: 'Connected & Permitted',
          guideKey: isPrinter ? 'printer-wifi' : 'mouse-dongle',
          rawDevice: usbDev,
          hasPermission: true,
          details: {
            'Product Name': prodName || 'N/A',
            'Manufacturer': mfgName || 'N/A',
            'Vendor ID (VID)': vendorHex,
            'Product ID (PID)': productHex,
            'Serial Number': usbDev.serialNumber || 'N/A',
            'USB Standard Version': `${usbDev.usbVersionMajor || 2}.${usbDev.usbVersionMinor || 0}`
          }
        });
      });
    } catch (err) {
      console.warn('WebUSB getDevices scan error:', err);
    }
  }

  // 4. Live WebHID Peripherals
  if (navigator.hid && typeof navigator.hid.getDevices === 'function') {
    try {
      const liveHidDevices = await navigator.hid.getDevices();
      liveHidDevices.forEach((hidDev, idx) => {
        if (!hidDev) return;

        const prodName = (hidDev.productName || '').trim();
        const vendorHex = '0x' + hidDev.vendorId.toString(16).padStart(4, '0');
        const productHex = '0x' + hidDev.productId.toString(16).padStart(4, '0');
        const displayName = prodName || `HID Hardware (${vendorHex}:${productHex})`;

        peripherals.push({
          id: `live-webhid-${idx}`,
          name: displayName,
          category: 'keyboard',
          type: 'WebHID Human Interface Device',
          method: 'WebHID API',
          icon: 'Cpu',
          status: hidDev.opened ? 'Open / Active' : 'Connected',
          guideKey: 'keyboard-bluetooth',
          rawDevice: hidDev,
          hasPermission: true,
          details: {
            'Product Name': prodName || 'N/A',
            'Vendor ID (VID)': vendorHex,
            'Product ID (PID)': productHex,
            'Device Connection State': hidDev.opened ? 'Active Pipe Open' : 'Permitted & Connected'
          }
        });
      });
    } catch (err) {
      console.warn('WebHID getDevices scan error:', err);
    }
  }

  // 5. Live Web Bluetooth Devices (if supported & granted)
  if (navigator.bluetooth && typeof navigator.bluetooth.getDevices === 'function') {
    try {
      const liveBtDevices = await navigator.bluetooth.getDevices();
      liveBtDevices.forEach((btDev, idx) => {
        if (!btDev) return;
        const name = (btDev.name || '').trim() || `Bluetooth Device (${btDev.id || idx})`;
        const isConnected = btDev.gatt ? btDev.gatt.connected : false;

        peripherals.push({
          id: `live-webbt-${btDev.id || idx}`,
          name,
          category: 'speakers',
          type: 'Bluetooth Wireless Peripheral',
          method: 'Web Bluetooth API',
          icon: 'Volume2',
          status: isConnected ? 'Connected & Active GATT' : 'Paired / Permitted',
          guideKey: 'speakers-bluetooth',
          rawDevice: btDev,
          hasPermission: true,
          details: {
            'Device Name': name,
            'Bluetooth ID': btDev.id || 'N/A',
            'GATT Connected': isConnected ? 'Yes' : 'No'
          }
        });
      });
    } catch (err) {
      // getDevices may not be supported on all browser platforms
    }
  }

  // 6. Live Active Network Interface (ONLY IF ONLINE)
  if (typeof navigator.onLine !== 'undefined' && navigator.onLine === true) {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const connType = conn ? conn.effectiveType || conn.type || 'Connected' : 'Active';
    
    peripherals.push({
      id: 'live-network-adapter',
      name: `Network Adapter (${connType.toUpperCase()})`,
      category: 'printer',
      type: 'Wi-Fi / LAN Network Interface',
      method: 'Network Information API',
      icon: 'Wifi',
      status: 'Online / Connected',
      guideKey: 'printer-wifi',
      hasPermission: true,
      details: {
        'Network State': 'Online (Active Connectivity)',
        'Effective Type': connType.toUpperCase(),
        'Estimated Bandwidth': conn && conn.downlink ? `${conn.downlink} Mbps` : 'N/A',
        'Round Trip Time (RTT)': conn && conn.rtt ? `${conn.rtt} ms` : 'N/A'
      }
    });
  }

  return peripherals;
}

/**
 * Subscribes to live peripheral plug & play events.
 * Executes callback whenever a device is attached or removed.
 */
export function subscribePeripheralChanges(callback) {
  if (typeof window === 'undefined') return () => {};

  const handleEvent = async () => {
    const updated = await detectConnectedPeripherals();
    callback(updated);
  };

  // Media Devices (Microphones, Headphones, Webcams)
  if (navigator.mediaDevices && typeof navigator.mediaDevices.addEventListener === 'function') {
    navigator.mediaDevices.addEventListener('devicechange', handleEvent);
  }

  // Gamepad Connection Events
  window.addEventListener('gamepadconnected', handleEvent);
  window.addEventListener('gamepaddisconnected', handleEvent);

  // WebUSB Connection Events
  if (navigator.usb && typeof navigator.usb.addEventListener === 'function') {
    navigator.usb.addEventListener('connect', handleEvent);
    navigator.usb.addEventListener('disconnect', handleEvent);
  }

  // WebHID Connection Events
  if (navigator.hid && typeof navigator.hid.addEventListener === 'function') {
    navigator.hid.addEventListener('connect', handleEvent);
    navigator.hid.addEventListener('disconnect', handleEvent);
  }

  // Return cleanup unsubscription function
  return () => {
    if (navigator.mediaDevices && typeof navigator.mediaDevices.removeEventListener === 'function') {
      navigator.mediaDevices.removeEventListener('devicechange', handleEvent);
    }
    window.removeEventListener('gamepadconnected', handleEvent);
    window.removeEventListener('gamepaddisconnected', handleEvent);
    if (navigator.usb && typeof navigator.usb.removeEventListener === 'function') {
      navigator.usb.removeEventListener('connect', handleEvent);
      navigator.usb.removeEventListener('disconnect', handleEvent);
    }
    if (navigator.hid && typeof navigator.hid.removeEventListener === 'function') {
      navigator.hid.removeEventListener('connect', handleEvent);
      navigator.hid.removeEventListener('disconnect', handleEvent);
    }
  };
}

/**
 * Optional helper to request temporary mic/audio media permission
 * so the browser reveals exact hardware model names instead of generic labels.
 */
export async function requestFullDeviceNamesPermission() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('Media Devices permission API not supported in this browser.');
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // Stop all audio tracks immediately after gaining permission
    stream.getTracks().forEach((track) => track.stop());
    return true;
  } catch (err) {
    console.warn('Permission denied or prompt dismissed:', err);
    return false;
  }
}
