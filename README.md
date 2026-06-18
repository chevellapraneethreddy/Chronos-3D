# Chronos 3D // Cybernetic Chronometer Customizer

An interactive 3D smartwatch design application built with React, Three.js (React Three Fiber & Drei), and a Node.js/Express backend. Users can customize strap materials, bezel finishes, casing alloys, indicator LED lights, and custom dial faces (Hologram, HUD, Neon) in real-time, saving their favorite configurations.

## Features
- **Interactive 3D Viewport**: Smooth OrbitControls, custom pan/zoom bounds, and auto-rotation toggles.
- **Three Dial Displays**:
  - *Hologram Matrix*: Floating wireframe sphere with rotating scanning grids.
  - *Tactical HUD*: Digital flight system layout showing simulated altitude and diagnostics.
  - *Neon Minimalist*: Sweeping, time-synchronized clock hands using React frame loop updates.
- **Glassmorphic Control Dashboard**: Sleek translucent panels for color adjustments and camera angle focus controls.
- **Persistence Storage**: Node.js Express server backend persisting configurations locally in a JSON database (`data/saved_configs.json`).
- **Telemetry Order Form**: Submit inquiry requests directly to the Express server logs.

## Tech Stack
- **Frontend**: React (Vite), Three.js, React Three Fiber (R3F), React Three Drei, Vanilla CSS, Lucide Icons
- **Backend**: Node.js, Express, Cors

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/chevellapraneethreddy/Chronos-3D.git
   cd Chronos-3D
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run in development mode**:
   ```bash
   npm run dev
   ```
   - Frontend client: [http://localhost:5173](http://localhost:5173)
   - Express backend: [http://localhost:3001](http://localhost:3001)

4. **Production Build**:
   ```bash
   npm run build
   ```
