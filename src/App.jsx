import React, { useState, useEffect } from 'react';
import Watch3D from './components/Watch3D.jsx';
import ControlPanel from './components/ControlPanel.jsx';
import { ShieldAlert, Compass, Eye, RotateCw } from 'lucide-react';

const FALLBACK_OPTIONS = {
  parts: {
    strap: [
      { id: 'stealth-black', name: 'Stealth Black', hex: '#111111', price: 0 },
      { id: 'cobalt-blue', name: 'Cobalt Blue', hex: '#1e40af', price: 29 },
      { id: 'crimson-red', name: 'Crimson Red', hex: '#b91c1c', price: 29 },
      { id: 'cyber-purple', name: 'Cyber Purple', hex: '#7c3aed', price: 39 },
      { id: 'hazard-orange', name: 'Hazard Orange', hex: '#ea580c', price: 39 }
    ],
    bezel: [
      { id: 'brushed-steel', name: 'Brushed Steel', hex: '#888888', finish: 'metal', price: 0 },
      { id: 'matte-black', name: 'Matte Black', hex: '#222222', finish: 'matte', price: 19 },
      { id: 'rose-gold', name: 'Rose Gold', hex: '#b45309', finish: 'metal', price: 49 },
      { id: 'carbon-fiber', name: 'Carbon Fiber', hex: '#333333', finish: 'carbon', price: 59 }
    ],
    case: [
      { id: 'titanium-silver', name: 'Titanium Silver', hex: '#aaaaaa', price: 0 },
      { id: 'deep-space', name: 'Deep Space Gray', hex: '#3f3f46', price: 0 },
      { id: 'cyberpunk-magenta', name: 'Cyberpunk Magenta', hex: '#db2777', price: 39 },
      { id: 'aurora-gold', name: 'Aurora Gold', hex: '#d97706', price: 59 }
    ],
    lights: [
      { id: 'cyan', name: 'Neon Cyan', hex: '#06b6d4', glow: true },
      { id: 'green', name: 'Acid Green', hex: '#22c55e', glow: true },
      { id: 'pink', name: 'Hot Pink', hex: '#ec4899', glow: true },
      { id: 'yellow', name: 'Warning Yellow', hex: '#eab308', glow: true }
    ],
    screen: [
      { id: 'holo-matrix', name: 'Hologram Matrix', type: 'hologram' },
      { id: 'digital-hud', name: 'Tactical HUD', type: 'digital' },
      { id: 'classic-neon', name: 'Neon Minimalist', type: 'neon' }
    ]
  },
  environments: [
    { id: 'studio', name: 'Studio Dark', bg: '#0b0f19' },
    { id: 'neon', name: 'Cyberpunk Grid', bg: '#03000a' },
    { id: 'space', name: 'Deep Nebula', bg: '#020205' }
  ]
};

export default function App() {
  const [options, setOptions] = useState(null);
  const [currentConfig, setCurrentConfig] = useState(null);
  const [activeEnv, setActiveEnv] = useState('studio');
  const [activeView, setActiveView] = useState('perspective');
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [savedDesigns, setSavedDesigns] = useState([]);
  
  // Status states
  const [loading, setLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);
  const [saving, setSaving] = useState(false);
  const [inquiryStatus, setInquiryStatus] = useState(null);

  // 1. Fetch options from Node backend API, fallback on failure
  useEffect(() => {
    // Artificial smooth loading animation for premium feel
    const timer = setInterval(() => {
      setLoadPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500); // Small extra delay to clear out smoothly
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 80);

    const fetchData = async () => {
      try {
        const response = await fetch('/api/config');
        if (!response.ok) throw new Error('API down');
        const data = await response.json();
        setOptions(data);
        initializeConfig(data);
      } catch (err) {
        console.warn('Backend server not detected. Loading local fallback configurations.', err);
        setOptions(FALLBACK_OPTIONS);
        initializeConfig(FALLBACK_OPTIONS);
      }
    };

    fetchData();
    return () => clearInterval(timer);
  }, []);

  // 2. Fetch saved configurations from backend
  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const response = await fetch('/api/saved-designs');
        if (response.ok) {
          const data = await response.json();
          setSavedDesigns(data);
        }
      } catch (err) {
        console.warn('Failed to load saved designs from server:', err);
      }
    };
    
    if (!loading) {
      fetchSaved();
    }
  }, [loading]);

  const initializeConfig = (data) => {
    setCurrentConfig({
      strap: data.parts.strap[0],
      bezel: data.parts.bezel[0],
      case: data.parts.case[0],
      lights: data.parts.lights[0],
      screen: data.parts.screen[0]
    });
  };

  const handleConfigChange = (partKey, option) => {
    setCurrentConfig((prev) => ({
      ...prev,
      [partKey]: option
    }));
  };

  const handleSaveDesign = async (name) => {
    setSaving(true);
    const payload = {
      name,
      config: currentConfig
    };

    try {
      const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('Save failed');
      const result = await response.json();
      
      // Update saved configurations list
      setSavedDesigns((prev) => [...prev, result.design]);
    } catch (err) {
      alert('Could not save design. (Node.js server might be offline, configuration saved locally in memory)');
      // Simulate local save for standalone offline work
      const localMockDesign = {
        id: Date.now().toString(),
        name,
        config: currentConfig,
        createdAt: new Date().toISOString()
      };
      setSavedDesigns((prev) => [...prev, localMockDesign]);
    } finally {
      setSaving(false);
    }
  };

  const handleLoadDesign = (config) => {
    setCurrentConfig(config);
  };

  const handleSubmitInquiry = async (formData) => {
    setInquiryStatus({ success: true, message: 'Submitting telemetry data...' });
    
    // Add current design reference
    const payload = {
      ...formData,
      designId: currentConfig?.strap?.id + '-' + currentConfig?.bezel?.id + '-' + currentConfig?.case?.id
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.ok) {
        setInquiryStatus({ success: true, message: data.message });
      } else {
        setInquiryStatus({ success: false, message: data.error || 'Submission failed' });
      }
    } catch (err) {
      console.warn('Backend offline. Emulating successful message submission.');
      setTimeout(() => {
        setInquiryStatus({ 
          success: true, 
          message: 'Order simulated successfully! (Offline mode: telemetry logged in client memory)' 
        });
      }, 1000);
    }
  };

  // Interactive View Controls
  const handleViewChange = (viewName) => {
    setActiveView(viewName);
  };

  if (loading || !currentConfig) {
    return (
      <div className="loading-screen">
        <h2 style={{ fontFamily: 'var(--font-header)', fontSize: '1.5rem', letterSpacing: '0.2em', color: 'var(--text-primary)' }} className="glow-text">
          INITIALIZING TELEMETRY //
        </h2>
        <div className="loader-bar-bg">
          <div className="loader-bar-fill" style={{ width: `${Math.min(loadPercent, 100)}%` }}></div>
        </div>
        <p style={{ marginTop: '16px', fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
          LOADING THREE.JS RENDERER & ASSETS... {Math.min(loadPercent, 100)}%
        </p>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Ambient Visual Layers */}
      <div className="cyber-grid"></div>
      <div className="scanline"></div>

      {/* Main 3D Canvas Area */}
      <div className="canvas-container">
        
        {/* Floating Instruction overlay */}
        <div className="canvas-overlay top-left">
          <div className="hud-panel">
            <Compass size={16} className="spin" style={{ color: 'var(--accent-cyan)' }} />
            <div>
              <span className="hud-title">3D Viewport Controls</span>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Drag to Orbit / Scroll to Zoom</p>
            </div>
          </div>
        </div>

        {/* Floating Diagnostics overlay */}
        <div className="canvas-overlay bottom-center">
          <div className="hud-panel">
            <span className="hud-title">LNK: <span style={{ color: '#22c55e' }}>ONLINE</span></span>
            <div style={{ width: '1px', height: '14px', background: 'var(--border-color)' }}></div>
            <span className="hud-title">REND: <span style={{ color: 'var(--accent-cyan)' }}>R3F-V8</span></span>
            <div style={{ width: '1px', height: '14px', background: 'var(--border-color)' }}></div>
            <span className="hud-title">ENV: <span style={{ color: 'var(--accent-pink)' }}>{activeEnv.toUpperCase()}</span></span>
          </div>
        </div>

        {/* Quick View Angle Buttons */}
        <div className="view-controls">
          <button 
            className={`view-btn ${activeView === 'perspective' ? 'active' : ''}`}
            onClick={() => handleViewChange('perspective')}
            title="Reset perspective angle"
          >
            <Compass size={18} />
          </button>
          <button 
            className={`view-btn ${activeView === 'front' ? 'active' : ''}`}
            onClick={() => handleViewChange('front')}
            title="View Dial face"
          >
            <Eye size={18} />
          </button>
          <button 
            className={`view-btn ${isAutoRotate ? 'active' : ''}`}
            onClick={() => setIsAutoRotate(!isAutoRotate)}
            title="Toggle automatic rotation"
          >
            <RotateCw size={18} className={isAutoRotate ? 'spin' : ''} />
          </button>
        </div>

        {/* 3D Canvas */}
        <Watch3D 
          config={currentConfig}
          activeEnv={activeEnv}
          activeView={activeView}
          isAutoRotate={isAutoRotate}
        />
      </div>

      {/* Control Panels Side Menu */}
      <ControlPanel 
        options={options}
        currentConfig={currentConfig}
        onConfigChange={handleConfigChange}
        activeEnv={activeEnv}
        onEnvChange={setActiveEnv}
        activeView={activeView}
        onViewChange={handleViewChange}
        isAutoRotate={isAutoRotate}
        onAutoRotateToggle={() => setIsAutoRotate(!isAutoRotate)}
        savedDesigns={savedDesigns}
        onSaveDesign={handleSaveDesign}
        onLoadDesign={handleLoadDesign}
        onSubmitInquiry={handleSubmitInquiry}
        saving={saving}
        inquiryStatus={inquiryStatus}
      />
    </div>
  );
}
