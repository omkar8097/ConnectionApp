# ConnectionApp — Peripheral Pairing & Setup Guides

ConnectionApp is an interactive, step-by-step peripheral pairing and setup guide assistant with **real-time connected peripheral auto-detection**. It automatically detects hardware connected to the host device (Audio output/Headphones, Microphones, Webcams, Game Controllers, Mice, Keyboards, USB devices, Wi-Fi adapters) and provides tailored setup and troubleshooting guides across major operating systems including Windows, macOS, Linux, ChromeOS, Android, and iOS.

## Features

- 🎧 **TWS Earbuds Live Control Center**: Monitor Left Earbud, Right Earbud, and Charging Case battery percentages, switch ANC Noise Cancellation modes (`ANC`, `Transparent`, `Off`), customize 5-Band Web Audio Equalizer, and activate "Find My Earbuds" chime beacon.
- 🔌 **Live API Peripheral Auto-Detection**: Queries live hardware directly from browser API endpoints (`MediaDevices`, `Gamepad API`, `WebUSB`, `WebHID`, `WebBluetooth`). Zero hardcoded devices or static dummy fallbacks are used.
- 🔬 **Detailed Hardware Specs Inspection Modal**: View deep technical specifications for each connected peripheral (Device ID, Group Cluster ID, Vendor/Product IDs, Channels, Precision, Mapping Layouts, Haptics, Bandwidth) with copyable telemetry payloads.
- ⚡ **Plug-and-Play Live Updates**: Listens to system hardware connection events (`devicechange`, `gamepadconnected`, `connect`, `disconnect`) to update connected status immediately when devices are plugged in or removed.
- 📡 **OS Auto-Detection & Platform Switching**: Automatically identifies the user's operating system (Windows, macOS, Linux, ChromeOS, Android, iOS) and tailors setup steps accordingly.
- 🎯 **Interactive Step-by-Step Guides**: Step progress tracking, platform-specific terminal commands, pairing mode instructions, and interactive checklists.
- 🛠️ **Troubleshooting Wizard**: Decision tree logic for resolving pairing failures, audio lag, driver errors, and connection drops.
- 💻 **Hardware Diagnostics Tool**: Uses browser Web Bluetooth APIs to test adapter availability and detect nearby Bluetooth LE devices.
- 🔍 **Global Search Modal**: Quick search across all device guides, categories, and troubleshooting topics.
- 🌙 **Revamped Light & Dark Modes**: Curated design system featuring Google Fonts (`Plus Jakarta Sans`, `Outfit`), ambient glowing mesh backdrops, glassmorphic cards, and crisp contrast in both Light and Dark themes.
- 📱 **Full Mobile & Tablet Responsiveness**: Touch-optimized layout with horizontal swappable category pills, touch-friendly hardware scanner buttons, and responsive modal viewports.

## Tech Stack

- **Framework / Bundler**: React 19, Vite 8
- **Styling**: Tailwind CSS v4, Glassmorphism, CSS Custom Variables
- **Icons**: Lucide React (`lucide-react`)
- **Effects**: `canvas-confetti`
- **Code Quality**: Oxlint (`oxlint`)
- **Deployment**: GitHub Pages (`gh-pages` + GitHub Actions CI/CD)

## 🚀 GitHub Pages Deployment

### Option A: Automatic Deployment via GitHub Actions (Recommended)
1. Push your repository to GitHub.
2. In your GitHub repository, navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. Pushing code to `main` branch will automatically trigger `.github/workflows/deploy.yml` and publish your site!

### Option B: Manual Terminal Command Deployment
Run the single deploy command in your terminal:
```bash
npm run deploy
```
*This command automatically executes `npm run build` and publishes the compiled `dist/` directory to the `gh-pages` branch.*

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`.

## Available Scripts

- `npm run dev`: Starts the Vite development server with HMR.
- `npm run build`: Compiles and bundles production assets into `dist/`.
- `npm run preview`: Previews the built production app locally.
- `npm run lint`: Runs Oxlint static code analysis.

## Project Structure

```
ConnectionApp/
├── index.html                  # HTML entry point with metadata
├── package.json                # Project dependencies & scripts
├── vite.config.js              # Vite configuration
├── CLAUDE.md                   # AI assistant project documentation & guidelines
├── README.md                   # Project overview & documentation
└── src/
    ├── main.jsx                # React root renderer
    ├── App.jsx                 # Main state container & router logic
    ├── index.css               # Global styles & glassmorphism theme tokens
    ├── App.css                 # Supplemental component styles
    ├── components/             # Modular React components
    │   └── ConnectedPeripheralsSection.jsx # Live detected peripherals dashboard card
    ├── data/                   # Peripheral guides & troubleshooting decision trees
    └── utils/                  # Peripheral detector, OS detection & Web Bluetooth helpers
        └── peripheralDetector.js # Unified multi-API hardware auto-detection engine
```

## Documentation Synchronization

See [CLAUDE.md](file:///c:/Users/USER/Documents/ConnectionApp/CLAUDE.md) for working notes for AI assistants working in this repository.
