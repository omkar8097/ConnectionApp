export const PERIPHERAL_CATEGORIES = [
  {
    id: 'speakers',
    title: 'Bluetooth Speakers & Headphones',
    shortTitle: 'Speakers & Audio',
    iconName: 'Speaker',
    description: 'Pair wireless speakers, earbuds, and headsets to any phone or computer.',
    connectionTypes: ['bluetooth'],
    badge: 'Audio'
  },
  {
    id: 'mouse',
    title: 'Computer Mice',
    shortTitle: 'Mice',
    iconName: 'Mouse',
    description: 'Connect Bluetooth, 2.4GHz wireless dongle, or wired USB mice.',
    connectionTypes: ['bluetooth', 'dongle', 'usb'],
    badge: 'Input'
  },
  {
    id: 'keyboard',
    title: 'Keyboards',
    shortTitle: 'Keyboards',
    iconName: 'Keyboard',
    description: 'Setup Bluetooth multi-device keyboards, RF USB dongles, or mechanical USB keyboards.',
    connectionTypes: ['bluetooth', 'dongle', 'usb'],
    badge: 'Input'
  },
  {
    id: 'printer',
    title: 'Printers & Scanners',
    shortTitle: 'Printers',
    iconName: 'Printer',
    description: 'Configure Wi-Fi AirPrint/Mopria, Bluetooth, USB Direct, or Network Shared printers.',
    connectionTypes: ['wifi', 'usb', 'bluetooth', 'network'],
    badge: 'Output'
  }
];

export const CONNECTION_TYPES = {
  bluetooth: { label: 'Bluetooth', icon: 'Bluetooth', desc: 'Wireless short-range direct pairing' },
  dongle: { label: '2.4GHz RF Dongle', icon: 'Usb', desc: 'Plug-and-play USB receiver' },
  usb: { label: 'Wired USB', icon: 'Cable', desc: 'Direct cable connection (USB-A / USB-C / OTG)' },
  wifi: { label: 'Wi-Fi / AirPrint / Mopria', icon: 'Wifi', desc: 'Wireless network printing' },
  network: { label: 'Network Shared', icon: 'Network', desc: 'LAN IP / Windows Print Share' }
};

export const GUIDES_DATABASE = {
  'speakers-bluetooth': {
    categoryId: 'speakers',
    connectionType: 'bluetooth',
    title: 'How to Connect a Bluetooth Speaker or Headphones',
    updatedDate: 'August 2026',
    estimatedTime: '2 - 4 mins',
    difficulty: 'Easy',
    prerequisites: [
      'Speaker/Headphones fully charged or plugged into power',
      'Speaker turned ON and placed in Pairing Mode (LED usually blinking fast)',
      'Device located within 3 feet (1 meter) during initial pairing'
    ],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Turn on Pairing Mode on your Speaker',
            description: 'Press and hold the Bluetooth button on your speaker for 3–5 seconds until the status light flashes rapidly or an audio chime plays.',
            tip: 'For headphones like Sony or Bose, hold the Power button down from OFF state until you hear "Pairing".'
          },
          {
            stepNumber: 2,
            title: 'Open Windows Bluetooth Settings',
            description: 'Press Win + I to open Settings. Go to Bluetooth & devices (or Devices in Windows 10).',
            shortcut: 'Win + I → Bluetooth & devices',
            visualTag: 'Settings UI'
          },
          {
            stepNumber: 3,
            title: 'Turn Bluetooth ON and click Add Device',
            description: 'Toggle the Bluetooth switch to ON. Click the "Add device" button at the top, then select "Bluetooth (Audio devices, mice, keyboards)".',
            visualTag: 'Button: Add device'
          },
          {
            stepNumber: 4,
            title: 'Select your Speaker & Connect',
            description: 'Wait a few seconds for your speaker name (e.g. JBL Flip, Bose SoundLink) to appear in the list. Click it to pair.',
            successText: 'Connected audio, voice for media playback'
          }
        ],
        pitfalls: [
          'If Windows asks for a PIN, default is usually 0000 or 1234.',
          'If no sound plays after connecting, right-click the speaker icon in system tray → Sound settings → set Bluetooth device as Default Output.'
        ]
      },
      mac: {
        platformName: 'macOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Put Speaker in Pairing Mode',
            description: 'Ensure your Bluetooth speaker or headphones are powered on and flashing in pairing mode.',
            tip: 'If previously paired to your phone, turn off phone Bluetooth first so it doesn’t hijack the connection.'
          },
          {
            stepNumber: 2,
            title: 'Open System Settings → Bluetooth',
            description: 'Click the Apple Menu () top-left → System Settings (or System Preferences) → click Bluetooth in the sidebar.',
            shortcut: ' → System Settings → Bluetooth'
          },
          {
            stepNumber: 3,
            title: 'Hover over Nearby Devices & Click Connect',
            description: 'Look under "Nearby Devices" at the bottom of the list. Hover over your speaker name and click "Connect".',
            successText: 'Connected & set as active sound output'
          }
        ],
        pitfalls: [
          'Ensure macOS Control Center → Sound is toggled to your Bluetooth speaker output.'
        ]
      },
      android: {
        platformName: 'Android (Samsung, Pixel, OnePlus)',
        steps: [
          {
            stepNumber: 1,
            title: 'Put Speaker in Pairing Mode',
            description: 'Press the Bluetooth pairing button on your speaker. The LED indicator should blink.',
            tip: 'Fast Pair pop-up may automatically appear on Google Pixel or Android 10+ devices!'
          },
          {
            stepNumber: 2,
            title: 'Open Settings → Connected Devices',
            description: 'Swipe down twice from top of screen to reveal Quick Settings. Touch & hold the Bluetooth icon, or go to Settings → Connected devices → Pair new device.',
            shortcut: 'Swipe down → Hold Bluetooth icon → Pair new device'
          },
          {
            stepNumber: 3,
            title: 'Tap Available Device to Pair',
            description: 'Under Available Devices, tap your speaker’s name. Confirm the pairing prompt when requested.',
            successText: 'Connected for Calls & Media Audio'
          }
        ],
        pitfalls: [
          'If audio is quiet, check "Media Volume Sync" or turn up phone volume key during playback.'
        ]
      },
      ios: {
        platformName: 'iOS / iPadOS (iPhone & iPad)',
        steps: [
          {
            stepNumber: 1,
            title: 'Enter Pairing Mode on Speaker',
            description: 'Hold Bluetooth button until the light flashes blue or white.',
            tip: 'Keep AirPods/Beats in their case with lid open and hold back button until white light pulses.'
          },
          {
            stepNumber: 2,
            title: 'Go to Settings → Bluetooth',
            description: 'Open Settings app on your iPhone/iPad and select Bluetooth. Ensure Bluetooth switch is ON (green).',
            shortcut: 'Settings → Bluetooth → ON'
          },
          {
            stepNumber: 3,
            title: 'Tap Speaker under "Other Devices"',
            description: 'Scroll to "OTHER DEVICES" section at the bottom. Tap your speaker name to pair.',
            successText: 'Connected'
          }
        ],
        pitfalls: [
          'If audio routes to phone speaker, open Control Center → tap AirPlay icon on media widget → select Bluetooth speaker.'
        ]
      },
      linux: {
        platformName: 'Linux (Ubuntu / Fedora / Arch)',
        steps: [
          {
            stepNumber: 1,
            title: 'Enable Bluetooth & Open Bluetooth Manager',
            description: 'In GNOME / KDE settings, open Bluetooth. Alternatively, launch terminal for `bluetoothctl`.',
            command: 'bluetoothctl'
          },
          {
            stepNumber: 2,
            title: 'Terminal / GUI Pairing Command',
            description: 'In `bluetoothctl`, type `power on`, then `scan on`. Note your speaker MAC address (e.g., 00:11:22:33:44:55).',
            command: 'scan on\npair 00:11:22:33:44:55\nconnect 00:11:22:33:44:55\ntrust 00:11:22:33:44:55'
          },
          {
            stepNumber: 3,
            title: 'Set PulseAudio / PipeWire Output',
            description: 'Open Sound Settings or `pavucontrol` and select A2DP Sink (High Fidelity Playback).',
            command: 'pavucontrol'
          }
        ],
        pitfalls: [
          'If HSP/HFP profile sounds metallic, switch codec profile to A2DP (LDAC/AAC/SBC) in PulseAudio.'
        ]
      },
      chromeos: {
        platformName: 'ChromeOS (Chromebook)',
        steps: [
          {
            stepNumber: 1,
            title: 'Set Speaker to Pairing Mode',
            description: 'Ensure Bluetooth pairing LED on speaker is flashing.',
            tip: 'Bring Chromebook near speaker.'
          },
          {
            stepNumber: 2,
            title: 'Click Status Bar → Bluetooth',
            description: 'Click the clock area at bottom-right corner → click the Bluetooth dropdown arrow → enable Bluetooth if disabled.',
            shortcut: 'Bottom-Right Quick Settings → Bluetooth → Pair new device'
          },
          {
            stepNumber: 3,
            title: 'Select Unpaired Device',
            description: 'Under "Unpaired devices", click your speaker name.',
            successText: 'Connected to Bluetooth device'
          }
        ],
        pitfalls: [
          'If output does not switch automatically, click Audio Settings icon next to volume slider and select Bluetooth.'
        ]
      }
    }
  },

  'mouse-dongle': {
    categoryId: 'mouse',
    connectionType: 'dongle',
    title: 'How to Connect a 2.4GHz Wireless USB Dongle Mouse',
    updatedDate: 'August 2026',
    estimatedTime: '1 min',
    difficulty: 'Very Easy',
    prerequisites: [
      'AA or AAA battery inserted with correct polarity, or rechargeable mouse turned ON',
      '2.4GHz USB Receiver (USB-A nano dongle)',
      'USB-A port on computer (or USB-C to USB-A OTG adapter for USB-C laptops/phones)'
    ],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Turn Mouse ON',
            description: 'Locate the power switch on the bottom of the mouse and slide it to ON (green indicator).',
            tip: 'Check that optics/laser lights up on bottom.'
          },
          {
            stepNumber: 2,
            title: 'Plug Dongle into USB Port',
            description: 'Insert the 2.4GHz nano receiver into an available USB port on your PC.',
            visualTag: 'Plug & Play'
          },
          {
            stepNumber: 3,
            title: 'Automatic Driver Installation',
            description: 'Windows automatically installs standard HID driver within 5–10 seconds. Move mouse to test cursor.',
            successText: 'Ready to use!'
          }
        ],
        pitfalls: [
          'If cursor stutters, move USB dongle away from USB 3.0 external hard drives or Wi-Fi routers (2.4GHz interference).'
        ]
      },
      mac: {
        platformName: 'macOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Connect Receiver (Use USB-C Adapter if needed)',
            description: 'Plug the USB dongle into your Mac. On MacBooks with only USB-C ports, use an Apple or third-party USB-C to USB-A adapter hub.',
            tip: 'Dongle works instantly without special drivers.'
          },
          {
            stepNumber: 2,
            title: 'Power ON Mouse',
            description: 'Turn bottom switch to ON.',
            successText: 'Cursor active'
          },
          {
            stepNumber: 3,
            title: 'Adjust Scroll Direction (Optional)',
            description: 'If scrolling feels upside down, go to System Settings → Mouse → toggle off "Natural Scrolling".',
            shortcut: ' → System Settings → Mouse'
          }
        ],
        pitfalls: ['Some high-end Logitech/Razer mice require Options+ software for custom side buttons.']
      },
      android: {
        platformName: 'Android (Tablet / Phone)',
        steps: [
          {
            stepNumber: 1,
            title: 'Use USB-C OTG Adapter',
            description: 'Plug a USB Type-C to USB-A adapter into your Android USB-C charging port.',
            visualTag: 'USB OTG'
          },
          {
            stepNumber: 2,
            title: 'Plug Mouse Receiver',
            description: 'Insert mouse USB receiver into the adapter. Turn mouse ON.',
            successText: 'Pointer arrow immediately appears on screen!'
          }
        ],
        pitfalls: ['Ensure OTG function is enabled in Android Settings (on Oppo/Vivo/OnePlus devices).']
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Connect via Lightning / USB-C Camera Dongle',
            description: 'Plug USB receiver into Lightning to USB Camera Adapter or USB-C Hub on iPad.',
            shortcut: 'Plug Receiver into iPad'
          },
          {
            stepNumber: 2,
            title: 'Verify Pointer',
            description: 'A circular cursor dot will appear. Customize speed in Settings → General → Trackpad & Mouse.',
            successText: 'Connected'
          }
        ],
        pitfalls: ['Requires iOS 13.4 or iPadOS 13.4 or newer.']
      },
      linux: {
        platformName: 'Linux',
        steps: [
          {
            stepNumber: 1,
            title: 'Plug in Dongle & Power Mouse',
            description: 'Kernel standard `usbhid` module detects mouse instantly.',
            command: 'lsusb | grep -i mouse'
          }
        ],
        pitfalls: ['Logitech Unifying receivers can be paired using `solaar` utility in Linux.']
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Plug & Play Connection',
            description: 'Insert dongle into Chromebook USB port. Move mouse.',
            successText: 'Mouse cursor ready'
          }
        ],
        pitfalls: []
      }
    }
  },

  'mouse-bluetooth': {
    categoryId: 'mouse',
    connectionType: 'bluetooth',
    title: 'How to Connect a Bluetooth Mouse (No Dongle)',
    updatedDate: 'August 2026',
    estimatedTime: '2 mins',
    difficulty: 'Easy',
    prerequisites: [
      'Mouse turned ON and switch set to Bluetooth channel (1, 2, or 3)',
      'Pairing button held down until LED flashes rapidly'
    ],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Hold Mouse Pairing Button',
            description: 'Press and hold pairing button (bottom of mouse) for 3 seconds until LED blinks fast.',
            tip: 'On Logitech MX Master, select channel 1/2/3 and hold bottom button.'
          },
          {
            stepNumber: 2,
            title: 'Open Windows Settings → Add Device',
            description: 'Press Win + I → Bluetooth & devices → Add device → Bluetooth.',
            shortcut: 'Win + I → Add Device'
          },
          {
            stepNumber: 3,
            title: 'Select Mouse Name',
            description: 'Click mouse name (e.g., MX Anywhere, BT Mouse) to complete pairing.',
            successText: 'Mouse connected'
          }
        ],
        pitfalls: ['If Windows shows Swift Pair popup at bottom right, just click "Connect"!']
      },
      mac: {
        platformName: 'macOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Put Mouse in Bluetooth Pairing Mode',
            description: 'Hold channel or pairing button until LED flashes rapidly.',
            tip: 'Magic Mouse: Turn off switch, wait 3 seconds, turn switch ON while holding mouse on clean desk.'
          },
          {
            stepNumber: 2,
            title: 'System Settings → Bluetooth → Connect',
            description: 'Open  → System Settings → Bluetooth. Click Connect next to your mouse.',
            successText: 'Connected'
          }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [
          {
            stepNumber: 1,
            title: 'Pair via Bluetooth Settings',
            description: 'Go to Settings → Connected Devices → Pair new device → Tap mouse name.',
            successText: 'Connected'
          }
        ],
        pitfalls: []
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Settings → Bluetooth',
            description: 'Hold mouse pairing button → Open iPad Settings → Bluetooth → Tap mouse name under Other Devices.',
            successText: 'Connected'
          }
        ],
        pitfalls: []
      },
      linux: {
        platformName: 'Linux',
        steps: [
          {
            stepNumber: 1,
            title: 'Pair using GNOME Bluetooth or bluetoothctl',
            description: 'Open Bluetooth settings or use terminal.',
            command: 'bluetoothctl\nscan on\npair <MAC>\nconnect <MAC>'
          }
        ],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Quick Settings → Bluetooth',
            description: 'Click bottom-right clock → Bluetooth → Select Mouse under unpaired devices.',
            successText: 'Connected'
          }
        ],
        pitfalls: []
      }
    }
  },

  'mouse-usb': {
    categoryId: 'mouse',
    connectionType: 'usb',
    title: 'How to Connect a Wired USB Mouse',
    updatedDate: 'August 2026',
    estimatedTime: '30 secs',
    difficulty: 'Instant',
    prerequisites: ['Mouse with USB cable attached'],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Plug Cable into USB Port',
            description: 'Insert mouse USB cable into any open USB-A or USB-C port on PC.',
            successText: 'Cursor moves immediately'
          }
        ],
        pitfalls: []
      },
      mac: {
        platformName: 'macOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Plug USB Cable',
            description: 'Use USB-C adapter if your Mac only has Thunderbolt ports.',
            successText: 'Ready'
          }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [
          {
            stepNumber: 1,
            title: 'Plug via OTG Cable',
            description: 'Attach USB OTG cable to phone and plug mouse in.',
            successText: 'Pointer active'
          }
        ],
        pitfalls: []
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [
          { stepNumber: 1, title: 'Plug via Lightning/USB-C Hub', description: 'Plug wired USB mouse into adapter.', successText: 'Connected' }
        ],
        pitfalls: []
      },
      linux: {
        platformName: 'Linux',
        steps: [{ stepNumber: 1, title: 'Plug USB Cable', description: 'Plug into Linux PC.', successText: 'Works natively' }],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [{ stepNumber: 1, title: 'Plug USB Cable', description: 'Plug into Chromebook.', successText: 'Works instantly' }],
        pitfalls: []
      }
    }
  },

  'keyboard-bluetooth': {
    categoryId: 'keyboard',
    connectionType: 'bluetooth',
    title: 'How to Connect a Bluetooth Wireless Keyboard',
    updatedDate: 'August 2026',
    estimatedTime: '2 - 3 mins',
    difficulty: 'Easy',
    prerequisites: [
      'Fresh batteries installed or keyboard charged',
      'Power switch turned ON',
      'Know your keyboard pairing shortcut (e.g. Fn + 1 / Fn + P / back button)'
    ],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Activate Keyboard Bluetooth Channel',
            description: 'Turn on keyboard. Hold Fn + 1 (or Fn + P / Bluetooth button) for 3–5 seconds until channel light blinks fast.',
            tip: 'Logitech keyboards use keys F1, F2, F3 with Easy-Switch indicators.'
          },
          {
            stepNumber: 2,
            title: 'Win + I → Bluetooth & devices → Add device',
            description: 'Click Add Device → Bluetooth. Click your Keyboard name.',
            shortcut: 'Win + I → Add Device'
          },
          {
            stepNumber: 3,
            title: 'Type PIN Code & Press Enter (Critical Step!)',
            description: 'Windows will display a 6-digit PIN code on screen (e.g., 482910). Type those numbers on your wireless keyboard and press ENTER!',
            visualTag: 'Type PIN on Keyboard'
          }
        ],
        pitfalls: ['Must hit ENTER key after typing the PIN on the Bluetooth keyboard! If it fails, restart pairing.']
      },
      mac: {
        platformName: 'macOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Set Keyboard in Pairing Mode',
            description: 'Hold pairing shortcut (e.g. Fn + 1) until light flashes.',
            tip: 'Apple Magic Keyboard: Connect Lightning/USB-C cable once to Mac, turn switch ON, it auto-pairs instantly!'
          },
          {
            stepNumber: 2,
            title: 'System Settings → Bluetooth → Connect',
            description: 'Click Connect next to keyboard name. Type PIN code on keyboard if prompted + press Return key.',
            successText: 'Connected'
          }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [
          {
            stepNumber: 1,
            title: 'Settings → Connected Devices → Pair new device',
            description: 'Tap keyboard name → Type 6-digit passcode on physical keyboard → Press Enter.',
            successText: 'Keyboard Connected'
          }
        ],
        pitfalls: ['Change physical keyboard layout under Settings → System → Languages & Input → Physical Keyboard.']
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Settings → Bluetooth',
            description: 'Tap keyboard under Other Devices → Type displayed code on keyboard + press Enter.',
            successText: 'Connected'
          }
        ],
        pitfalls: []
      },
      linux: {
        platformName: 'Linux',
        steps: [
          {
            stepNumber: 1,
            title: 'Terminal / GUI Bluetooth Pairing',
            description: 'In terminal run `bluetoothctl`, type `pair <MAC>`, enter PIN code when prompted.',
            command: 'bluetoothctl\nscan on\npair <MAC_ADDRESS>'
          }
        ],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Quick Settings → Bluetooth → Pair device',
            description: 'Select keyboard, type code on keyboard + Enter.',
            successText: 'Connected'
          }
        ],
        pitfalls: []
      }
    }
  },

  'keyboard-dongle': {
    categoryId: 'keyboard',
    connectionType: 'dongle',
    title: 'How to Connect a 2.4GHz Wireless USB Receiver Keyboard',
    updatedDate: 'August 2026',
    estimatedTime: '1 min',
    difficulty: 'Very Easy',
    prerequisites: ['Keyboard power switch ON', 'Batteries installed', '2.4GHz Nano USB dongle'],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          { stepNumber: 1, title: 'Insert Dongle in PC USB Port', description: 'Plug receiver into USB slot. Turn keyboard power switch ON.', successText: 'Ready to type' }
        ],
        pitfalls: ['If keys fail to register, replace AAA batteries or switch USB port.']
      },
      mac: {
        platformName: 'macOS',
        steps: [
          { stepNumber: 1, title: 'Plug Receiver into Mac / USB Adapter', description: 'Keyboard Setup Assistant may appear. Press keys next to Shift keys to identify Mac layout.', successText: 'Connected' }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [
          { stepNumber: 1, title: 'Plug Receiver into USB-C OTG', description: 'Connect dongle to phone/tablet via OTG adapter.', successText: 'Instant typing' }
        ],
        pitfalls: []
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [{ stepNumber: 1, title: 'Plug Receiver into Camera Kit/Hub', description: 'Plug into iPad adapter.', successText: 'Connected' }],
        pitfalls: []
      },
      linux: {
        platformName: 'Linux',
        steps: [{ stepNumber: 1, title: 'Plug Receiver', description: 'Standard USB HID works automatically out-of-the-box.', successText: 'Connected' }],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [{ stepNumber: 1, title: 'Plug Dongle', description: 'Insert receiver into Chromebook.', successText: 'Connected' }],
        pitfalls: []
      }
    }
  },

  'keyboard-usb': {
    categoryId: 'keyboard',
    connectionType: 'usb',
    title: 'How to Connect a Wired USB Mechanical / Standard Keyboard',
    updatedDate: 'August 2026',
    estimatedTime: '30 secs',
    difficulty: 'Instant',
    prerequisites: ['Keyboard USB cable'],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [{ stepNumber: 1, title: 'Plug USB Cable', description: 'Plug into any available USB port.', successText: 'Works immediately' }],
        pitfalls: []
      },
      mac: {
        platformName: 'macOS',
        steps: [{ stepNumber: 1, title: 'Plug Cable', description: 'Plug into Mac USB/Thunderbolt port via adapter.', successText: 'Connected' }],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [{ stepNumber: 1, title: 'Connect via OTG', description: 'Plug wired keyboard into OTG USB-C connector.', successText: 'Connected' }],
        pitfalls: []
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [{ stepNumber: 1, title: 'Connect via Hub', description: 'Plug keyboard into iPad USB adapter.', successText: 'Connected' }],
        pitfalls: []
      },
      linux: {
        platformName: 'Linux',
        steps: [{ stepNumber: 1, title: 'Plug Cable', description: 'Native support.', successText: 'Connected' }],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [{ stepNumber: 1, title: 'Plug Cable', description: 'Native support.', successText: 'Connected' }],
        pitfalls: []
      }
    }
  },

  'printer-wifi': {
    categoryId: 'printer',
    connectionType: 'wifi',
    title: 'How to Connect a Wi-Fi Wireless Printer (AirPrint & Mopria)',
    updatedDate: 'August 2026',
    estimatedTime: '5 mins',
    difficulty: 'Moderate',
    prerequisites: [
      'Printer powered ON and connected to your home Wi-Fi network (via WPS button or printer touch screen settings)',
      'Computer or Phone connected to the SAME Wi-Fi network (2.4GHz / 5GHz band)',
      'Printer ink/paper loaded'
    ],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Ensure Printer & PC are on SAME Wi-Fi',
            description: 'Check Wi-Fi icon on printer display. Both devices must be on the same SSID network.',
            tip: 'If printer has a WPS button, press WPS on router then WPS on printer for 3 seconds to auto-join Wi-Fi!'
          },
          {
            stepNumber: 2,
            title: 'Open Settings → Printers & Scanners',
            description: 'Press Win + I → Bluetooth & devices → Printers & scanners.',
            shortcut: 'Win + I → Printers & scanners'
          },
          {
            stepNumber: 3,
            title: 'Click "Add device"',
            description: 'Click Add device button. Windows will search your local network for wireless printers.',
            visualTag: 'Network Discovery'
          },
          {
            stepNumber: 4,
            title: 'Select Printer & Install Driver',
            description: 'Click your printer name (e.g. HP DeskJet 3700, Epson EcoTank, Canon TS series). Click Add device.',
            successText: 'Ready to print'
          }
        ],
        pitfalls: [
          'If Windows cannot find printer, print a Network Configuration Page from printer menu to get its IP address, then click "The printer that I want isn\'t listed" → Add printer using TCP/IP address.'
        ]
      },
      mac: {
        platformName: 'macOS (AirPrint)',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Wi-Fi Connection',
            description: 'Ensure Mac and Printer are connected to same Wi-Fi.',
            tip: 'Most modern printers support Apple AirPrint natively without installing drivers!'
          },
          {
            stepNumber: 2,
            title: 'System Settings → Printers & Scanners',
            description: 'Open  → System Settings → Printers & Scanners → Click "Add Printer, Scanner, or Fax..."',
            shortcut: ' → Printers & Scanners'
          },
          {
            stepNumber: 3,
            title: 'Select AirPrint Printer & Click Add',
            description: 'Click printer name under Default tab. Ensure "Use:" menu displays "AirPrint" or "Secure AirPrint". Click Add.',
            successText: 'AirPrint Ready'
          }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android (Default Print Service / Mopria)',
        steps: [
          {
            stepNumber: 1,
            title: 'Connect Wi-Fi',
            description: 'Connect Android phone to same Wi-Fi network as printer.',
            tip: 'Android uses Mopria Print Alliance standard out-of-the-box.'
          },
          {
            stepNumber: 2,
            title: 'Settings → Connected devices → Connection preferences → Printing',
            description: 'Ensure "Default Print Service" is ON.',
            shortcut: 'Settings → Printing → Default Print Service'
          },
          {
            stepNumber: 3,
            title: 'Print any Document or Photo',
            description: 'Open document → tap 3 dots menu → Print → select printer name.',
            successText: 'Printing document'
          }
        ],
        pitfalls: ['For advanced scanning or ink levels, install official HP Smart, Epson iPrint, or Canon PRINT app from Play Store.']
      },
      ios: {
        platformName: 'iOS / iPadOS (AirPrint)',
        steps: [
          {
            stepNumber: 1,
            title: 'Connect iPhone/iPad to Same Wi-Fi',
            description: 'Verify Wi-Fi name matches printer network.',
            tip: 'Zero setup required for AirPrint printers!'
          },
          {
            stepNumber: 2,
            title: 'Share Button → Print',
            description: 'Open photo or document → tap Share button (box with up arrow) → scroll down & tap "Print".',
            shortcut: 'Share → Print'
          },
          {
            stepNumber: 3,
            title: 'Select Printer',
            description: 'Tap "Printer" option at top → select AirPrint printer → tap Print top right.',
            successText: 'Sent to Printer'
          }
        ],
        pitfalls: ['If "No AirPrint Printers Found" appears, restart Wi-Fi router or update printer firmware.']
      },
      linux: {
        platformName: 'Linux (CUPS / IPP Everywhere)',
        steps: [
          {
            stepNumber: 1,
            title: 'Open CUPS or GNOME Control Center',
            description: 'Open Settings → Printers → Add Printer. Driverless IPP Everywhere will discover network printer.',
            command: 'system-config-printer'
          },
          {
            stepNumber: 2,
            title: 'Manual IP Add via CUPS Web Interface (Optional)',
            description: 'Navigate to http://localhost:631 in browser → Administration → Add Printer → AppSocket/HP JetDirect or IPP.',
            command: 'http://localhost:631'
          }
        ],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Settings → Advanced → Print & Scan',
            description: 'Click Printers → automatically detected Wi-Fi printers appear at top. Click "Save".',
            shortcut: 'Settings → Printers → Save'
          }
        ],
        pitfalls: []
      }
    }
  },

  'printer-usb': {
    categoryId: 'printer',
    connectionType: 'usb',
    title: 'How to Connect a Wired USB Printer',
    updatedDate: 'August 2026',
    estimatedTime: '3 mins',
    difficulty: 'Easy',
    prerequisites: ['USB Printer cable (USB Type-B to USB-A or USB-C)', 'Printer power cable plugged in and turned ON'],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Power ON Printer & Connect Cable',
            description: 'Turn printer power ON first. Then plug USB cable into PC USB port.',
            tip: 'Windows Update will automatically download and configure driver.'
          },
          {
            stepNumber: 2,
            title: 'Verify in Settings → Printers & Scanners',
            description: 'Check Win + I → Bluetooth & devices → Printers & scanners. Printer will display status "Idle / Ready".',
            shortcut: 'Win + I → Printers'
          }
        ],
        pitfalls: ['If Windows shows "Driver is unavailable", download driver setup file from official vendor website (HP, Brother, Canon, Epson).']
      },
      mac: {
        platformName: 'macOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Plug USB Cable into Mac',
            description: 'macOS auto-detects USB printer. Go to System Settings → Printers & Scanners to verify.',
            successText: 'Ready'
          }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [
          {
            stepNumber: 1,
            title: 'Connect via USB OTG + Install Vendor Print Plugin',
            description: 'Plug printer USB into OTG adapter. Download HP Print Service or Brother Print Service plugin from Play Store.',
            successText: 'Ready'
          }
        ],
        pitfalls: []
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [
          { stepNumber: 1, title: 'USB Printing Unsupported natively', description: 'iOS requires Wi-Fi AirPrint or a wireless print server.', successText: 'Use Wi-Fi instead' }
        ],
        pitfalls: ['iPhone/iPad cannot print directly via USB cable.']
      },
      linux: {
        platformName: 'Linux',
        steps: [
          {
            stepNumber: 1,
            title: 'Plug USB & CUPS Auto-Config',
            description: 'CUPS automatically detects USB printer.',
            command: 'lpstat -p -d'
          }
        ],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [
          { stepNumber: 1, title: 'Plug USB Cable', description: 'Settings → Printers → Click Save on detected USB printer.', successText: 'Ready' }
        ],
        pitfalls: []
      }
    }
  },

  'printer-bluetooth': {
    categoryId: 'printer',
    connectionType: 'bluetooth',
    title: 'How to Connect a Portable Bluetooth Mobile Printer',
    updatedDate: 'August 2026',
    estimatedTime: '3 mins',
    difficulty: 'Easy',
    prerequisites: ['Portable Bluetooth receipt / thermal / photo printer turned ON', 'Bluetooth pairing mode active'],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          { stepNumber: 1, title: 'Win + I → Bluetooth & devices → Add device', description: 'Select printer name. Default pairing PIN is usually 0000 or 1234.', successText: 'Connected' }
        ],
        pitfalls: []
      },
      mac: {
        platformName: 'macOS',
        steps: [
          { stepNumber: 1, title: 'System Settings → Bluetooth', description: 'Pair printer. Add printer under Printers & Scanners.', successText: 'Connected' }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [
          { stepNumber: 1, title: 'Pair Bluetooth Printer in Settings', description: 'Settings → Connected devices → Pair printer. Use official thermal printer app (e.g. ESC/POS Print).', successText: 'Connected' }
        ],
        pitfalls: []
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [
          { stepNumber: 1, title: 'Pair via Vendor App', description: 'Many iOS Bluetooth photo printers (Fujifilm Instax, Phomemo) require pairing inside their dedicated iOS App!', successText: 'Connected via App' }
        ],
        pitfalls: []
      },
      linux: {
        platformName: 'Linux',
        steps: [{ stepNumber: 1, title: 'Pair via bluetoothctl & CUPS', description: 'Add RFCOMM serial port for Bluetooth printing.', command: 'rfcomm bind /dev/rfcomm0 <MAC>' }],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [{ stepNumber: 1, title: 'Quick Settings → Bluetooth', description: 'Pair printer.', successText: 'Connected' }],
        pitfalls: []
      }
    }
  },

  'printer-network': {
    categoryId: 'printer',
    connectionType: 'network',
    title: 'How to Connect a Network Shared or LAN IP Printer',
    updatedDate: 'August 2026',
    estimatedTime: '4 mins',
    difficulty: 'Moderate',
    prerequisites: ['Printer IP Address (e.g. 192.168.1.150) or Shared Computer Name (\\\\OFFICE-PC\\HPPrinter)'],
    platforms: {
      windows: {
        platformName: 'Windows 11 / 10',
        steps: [
          {
            stepNumber: 1,
            title: 'Add Printer via TCP/IP Address',
            description: 'Settings → Printers & scanners → Add device → Click "The printer that I want isn\'t listed" → Select "Add a printer using an IP address or hostname".',
            shortcut: 'Settings → Printers → Add by IP'
          },
          {
            stepNumber: 2,
            title: 'Type Printer IP Address',
            description: 'Device type: Autodetect → Hostname or IP address: enter IP (e.g. 192.168.1.120). Click Next.',
            successText: 'Shared Network Printer Installed'
          }
        ],
        pitfalls: ['Ensure printer static IP address is set on router DHCP server to prevent IP changes after reboot.']
      },
      mac: {
        platformName: 'macOS',
        steps: [
          {
            stepNumber: 1,
            title: 'Printers & Scanners → Add Printer → IP Tab',
            description: 'Click IP Globe icon at top. Address: 192.168.1.xxx. Protocol: LPD or IPP. Click Add.',
            successText: 'Network Printer Connected'
          }
        ],
        pitfalls: []
      },
      android: {
        platformName: 'Android',
        steps: [{ stepNumber: 1, title: 'Enter Printer IP in Print Plugin', description: 'In Mopria or HP plugin, select "Add Printer by IP".', successText: 'Connected' }],
        pitfalls: []
      },
      ios: {
        platformName: 'iOS / iPadOS',
        steps: [{ stepNumber: 1, title: 'Use AirPrint or App', description: 'AirPrint auto-detects LAN subnet.', successText: 'Connected' }],
        pitfalls: []
      },
      linux: {
        platformName: 'Linux',
        steps: [{ stepNumber: 1, title: 'Add socket:// or ipp:// in CUPS', description: 'Add URL `socket://192.168.1.xxx:9100`.', command: 'lpadmin -p NetworkPrinter -v socket://192.168.1.120:9100 -E' }],
        pitfalls: []
      },
      chromeos: {
        platformName: 'ChromeOS',
        steps: [{ stepNumber: 1, title: 'Settings → Printers → Add Printer Manually', description: 'Address: IP, Protocol: IPP.', successText: 'Connected' }],
        pitfalls: []
      }
    }
  }
};
