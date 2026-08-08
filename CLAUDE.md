# CLAUDE.md — Working notes for AI assistants 

This file is context for Claude (or any AI assistant) working in this repo. Read it before
making changes. Keep it and `README.md` in sync with the code — see "Update rule" at the bottom.

## Project Overview
**ConnectionApp** is an interactive, step-by-step peripheral pairing & setup guide assistant with real-time automatic hardware detection. It auto-detects connected peripherals on the host device (Audio output/Headphones, Microphones, Webcams, Gamepads, Mice, Keyboards, USB hardware, Network interfaces) and provides step-by-step pairing, setup, and troubleshooting guides across operating systems (Windows, macOS, Linux, ChromeOS, Android, iOS).

## Tech Stack & Dependencies
- **Framework / Bundler**: React 19 + Vite 8
- **Styling**: Tailwind CSS (v4 `@import "tailwindcss"` syntax) + Custom CSS Variables & Glassmorphism (`src/index.css`)
- **Icons**: Lucide React (`lucide-react`)
- **Animations / Effects**: `canvas-confetti`
- **Linter**: Oxlint (`oxlint`)

## Core Scripts & Commands
- `npm run dev`: Start Vite development server
- `npm run build`: Build production bundle into `dist/`
- `npm run deploy`: Build and deploy production bundle to GitHub Pages (`gh-pages` branch)
- `npm run preview`: Locally preview production build
- `npm run lint`: Run Oxlint static analysis

## Project Architecture & Directory Structure
```
ConnectionApp/
├── index.html                  # HTML entry point with metadata & favicon
├── package.json                # Dependencies, scripts & metadata
├── vite.config.js              # Vite configuration with React plugin
├── .oxlintrc.json              # Oxlint linting configuration
├── public/                     # Static assets
└── src/
    ├── main.jsx                # React app entry point
    ├── App.jsx                 # Main state container (OS detection, live peripheral state, tab navigation, modals)
    ├── index.css               # Global styles, Tailwind import, design tokens & glassmorphism
    ├── App.css                 # Supplemental styling
    ├── components/             # UI Components
    │   ├── Header.jsx              # Header with OS dropdown, live peripheral counter, theme toggle, search & tabs
    │   ├── OSAutoBanner.jsx        # Detected OS notification banner with quick change options
    │   ├── PeripheralDetailModal.jsx # Detailed hardware specs inspection modal with live telemetry & JSON payload export
    │   ├── TwsControlCenterModal.jsx # TWS Earbuds live battery telemetry, ANC noise cancellation, Web Audio EQ & locate beacon modal
    │   ├── DiagnosticTool.jsx      # Web Bluetooth / browser API hardware scanner & signal check modal
    │   └── SearchModal.jsx         # Search overlay across all guide topics and troubleshooting steps
    ├── data/                   # Content Data Structures
    │   ├── peripheralsData.js      # Guide steps, categories, OS-specific terminal commands & instructions
    │   └── troubleshootingData.js  # Troubleshooting wizard steps & diagnostic flows
    └── utils/                  # Utility Functions
        ├── osDetector.js           # User-Agent string parsing & navigator OS auto-detection logic
        ├── peripheralDetector.js   # Multi-API real-time connected peripheral scanner & plug-and-play listener
        ├── twsDetector.js          # TWS Earbuds battery telemetry & Web Audio API frequency/beacon engine
        └── webBluetooth.js        # Web Bluetooth API helper functions & connection diagnostic testing
```

## Key Feature Implementation Details
1. **Real-time Connected Peripheral Auto-Detection**:
   - `peripheralDetector.js` scans and aggregates hardware using browser-native APIs:
     - `navigator.mediaDevices.enumerateDevices()` (Audio Output/Headphones, Microphones, Webcams)
     - `navigator.getGamepads()` (Connected Xbox/PlayStation/Wireless Game Controllers)
     - `matchMedia('(pointer: fine)')` & live event listeners (Computer Mice / Trackpads & Keyboards)
     - `navigator.usb.getDevices()` & `navigator.hid.getDevices()` (WebUSB devices & WebHID hardware)
     - `navigator.connection` & `navigator.onLine` (Network / Wi-Fi adapters)
   - **Zero Hardcoding Policy**: Absolutely no static mock devices or dummy fallbacks are used. The app queries live system hardware directly from browser API endpoints (`enumerateDevices`, `getGamepads`, `getDevices`).
   - **Strict Connected-Only Filtering**: Any peripheral or interface that is disconnected, offline, or closed is strictly filtered out and omitted from the list.
   - Real-time plug-and-play event listeners (`devicechange`, `gamepadconnected`, `gamepaddisconnected`, `connect`, `disconnect`) update state instantly when hardware is plugged in or unplugged.

2. **OS Auto-Detection**:
   - `osDetector.js` uses navigator properties (`userAgent`, `platform`, `maxTouchPoints`) to identify Windows, macOS, Linux, Android, iOS, or ChromeOS.
   - OS preference is synchronized in `App.jsx` state (`userOS`) and used to dynamically adjust steps in `GuideViewer.jsx`.

3. **Guide Step Renderer & Dynamic Content**:
   - `peripheralsData.js` provides structured data for each device type (e.g., `speakers-bluetooth`, `printer-wifi`, etc.).
   - Steps adapt based on `userOS`, displaying platform-specific paths (e.g., Windows Settings vs macOS System Settings vs Linux CLI commands).

4. **Web Bluetooth & Hardware Diagnostics**:
   - `DiagnosticTool.jsx` and `webBluetooth.js` utilize the native browser `navigator.bluetooth` API when supported to test Bluetooth accessibility.

5. **Modern Visual Aesthetics & Theme Engine**:
   - Curated typography using Google Fonts (`Plus Jakarta Sans`, `Outfit`, `Fira Code`).
   - Sleek **Light Mode** (Porcelain white backdrop, soft layered shadows, high contrast navy text) and **Dark Mode** (Deep obsidian, glowing neon cyan/indigo/emerald borders, translucent glassmorphism).
   - **Full Mobile Responsiveness**: Touch-friendly target sizes, horizontal swipe category filters, scrollable modal containers, and mobile hardware scanner action bar.

---

## Update Rule (MANDATORY)
Whenever adding, modifying, or removing features, components, scripts, or dependencies:
1. **Update `CLAUDE.md`** to reflect structural, architectural, or technical changes.
2. **Update `README.md`** to keep project description, feature list, and usage documentation aligned with `CLAUDE.md` and codebase state.
