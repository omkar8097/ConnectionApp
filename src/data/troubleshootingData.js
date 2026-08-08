export const TROUBLESHOOTING_NODES = {
  start: {
    id: 'start',
    question: 'What type of issue are you experiencing?',
    options: [
      { text: 'Device is not showing up in Bluetooth list', nextId: 'not_showing' },
      { text: 'Pairing failed or PIN code rejected', nextId: 'pairing_failed' },
      { text: 'Connected but no sound / cursor / response', nextId: 'connected_no_response' },
      { text: 'Connection keeps dropping or lagging', nextId: 'frequent_disconnect' },
      { text: 'Printer is Offline or stuck in Queue', nextId: 'printer_offline' }
    ]
  },

  not_showing: {
    id: 'not_showing',
    question: 'Is the LED indicator light on your peripheral blinking rapidly?',
    options: [
      { text: 'No / Light is OFF or solid', nextId: 'led_off' },
      { text: 'Yes, it is blinking rapidly', nextId: 'led_blinking' }
    ]
  },

  led_off: {
    id: 'led_off',
    solutionTitle: 'Peripheral is NOT in Pairing Mode or Battery is Dead',
    solutionSteps: [
      '1. Charge the peripheral or replace batteries with fresh AA/AAA batteries.',
      '2. Turn power switch OFF, wait 5 seconds, then turn power switch ON.',
      '3. Press and hold the Bluetooth button (or Fn + 1 / Fn + P) for 3–5 seconds until the LED starts blinking rapidly.',
      '4. If previously paired to your phone or another computer, turn off Bluetooth on that other device so it does not auto-reconnect.'
    ],
    recommendedAction: 'Restart pairing process once LED is blinking.'
  },

  led_blinking: {
    id: 'led_blinking',
    solutionTitle: 'Computer / Phone Bluetooth Cache Issue',
    solutionSteps: [
      '1. Turn OFF Bluetooth on your host computer/phone, wait 5 seconds, and turn Bluetooth back ON.',
      '2. In Windows: Open Device Manager → Bluetooth → Right-click your Bluetooth Adapter → Disable Device → wait 5s → Enable Device.',
      '3. In macOS: Turn Bluetooth off in Control Center, or restart your Mac.',
      '4. Ensure Airplane Mode is turned OFF.',
      '5. Move peripheral closer (within 1 foot / 30cm) to eliminate interference.'
    ],
    recommendedAction: 'Refresh Bluetooth scanning window.'
  },

  pairing_failed: {
    id: 'pairing_failed',
    question: 'Did you get an error message like "Pairing Unsuccessful" or PIN prompt timeout?',
    options: [
      { text: 'Yes, PIN error or timeout', nextId: 'pin_error' },
      { text: 'No, it says "Try connecting again"', nextId: 'generic_fail' }
    ]
  },

  pin_error: {
    id: 'pin_error',
    solutionTitle: 'Incorrect PIN Code or Keyboard Type Timeout',
    solutionSteps: [
      '1. Standard default PIN codes are: 0000 or 1234.',
      '2. For Bluetooth keyboards: When Windows displays a PIN code on screen, you MUST type those digits on the wireless keyboard and press the ENTER key immediately.',
      '3. If no PIN is displayed, try typing 0000 on your host keyboard, press Enter, then type 0000 on the Bluetooth keyboard and press Enter.'
    ]
  },

  generic_fail: {
    id: 'generic_fail',
    solutionTitle: 'Remove Stale Device Records',
    solutionSteps: [
      '1. Open Bluetooth Settings on your device.',
      '2. Look under "Paired Devices" or "Saved Devices".',
      '3. Click "Forget Device" or "Unpair / Remove Device".',
      '4. Restart host device and initiate fresh pairing.'
    ]
  },

  connected_no_response: {
    id: 'connected_no_response',
    solutionTitle: 'Audio Output or Input Driver Not Selected',
    solutionSteps: [
      '1. For Speakers: Click Sound icon in taskbar/status bar → Ensure output device is set to your Bluetooth speaker (not built-in speakers).',
      '2. For Mouse/Keyboard: Check if mouse bottom channel button (1/2/3) is toggled to the correct active channel.',
      '3. For RF Dongles: Ensure dongle is plugged directly into a motherboard USB port rather than an unpowered USB hub.'
    ]
  },

  frequent_disconnect: {
    id: 'frequent_disconnect',
    solutionTitle: '2.4GHz Wireless Frequency Interference or Power Saving',
    solutionSteps: [
      '1. Bluetooth and 2.4GHz USB dongles share the 2.4GHz radio band with Wi-Fi routers and USB 3.0 ports.',
      '2. Move 2.4GHz USB dongles away from USB 3.0 ports (use a short USB extension cable if possible).',
      '3. Windows: Device Manager → Bluetooth Adapter → Properties → Power Management tab → Uncheck "Allow computer to turn off this device to save power".'
    ]
  },

  printer_offline: {
    id: 'printer_offline',
    solutionTitle: 'Printer Offline / Spooler Service Stuck',
    solutionSteps: [
      '1. Verify printer is connected to same Wi-Fi SSID network as your computer.',
      '2. Windows: Press Win + R → type `services.msc` → locate "Print Spooler" → right-click and select "Restart".',
      '3. Open Control Panel → Printers → Right-click printer → Uncheck "Use Printer Offline".',
      '4. Clear stuck print queue by deleting jobs.'
    ]
  }
};
