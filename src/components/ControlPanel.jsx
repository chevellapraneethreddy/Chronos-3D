import React, { useState } from 'react';
import { 
  RotateCw, Save, Mail, Layers, Compass, 
  Eye, X, Check, ArrowRight, Shield 
} from 'lucide-react';

export default function ControlPanel({ 
  options, 
  currentConfig, 
  onConfigChange, 
  activeEnv, 
  onEnvChange, 
  activeView, 
  onViewChange, 
  isAutoRotate, 
  onAutoRotateToggle,
  savedDesigns,
  onSaveDesign,
  onLoadDesign,
  onSubmitInquiry,
  saving,
  inquiryStatus
}) {
  const [activeTab, setActiveTab] = useState('customize'); // customize, environment, saved, inquire
  const [newDesignName, setNewDesignName] = useState('');
  const [showSaveModal, setShowSaveModal] = useState(false);
  
  // Inquiry state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Helper to calculate total price
  const calculateTotal = () => {
    let total = 299; // Base Price
    if (currentConfig.strap) total += currentConfig.strap.price || 0;
    if (currentConfig.bezel) total += currentConfig.bezel.price || 0;
    if (currentConfig.case) total += currentConfig.case.price || 0;
    return total;
  };

  const handleSaveSubmit = (e) => {
    e.preventDefault();
    if (!newDesignName.trim()) return;
    onSaveDesign(newDesignName);
    setNewDesignName('');
    setShowSaveModal(false);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
    onSubmitInquiry({
      name: contactName,
      email: contactEmail,
      message: contactMessage
    });
    setContactMessage('');
  };

  return (
    <div className="sidebar glass-panel">
      {/* Brand Header */}
      <div className="header-brand">
        <div className="brand-logo">C</div>
        <div>
          <h1 className="brand-text">Chronos 3D</h1>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>CYBERNETIC CHRONOMETER</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <button 
          className={`tab-btn ${activeTab === 'customize' ? 'active' : ''}`}
          onClick={() => setActiveTab('customize')}
        >
          <Layers size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Parts
        </button>
        <button 
          className={`tab-btn ${activeTab === 'environment' ? 'active' : ''}`}
          onClick={() => setActiveTab('environment')}
        >
          <Compass size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Lights
        </button>
        <button 
          className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          <Save size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Saved
        </button>
        <button 
          className={`tab-btn ${activeTab === 'inquire' ? 'active' : ''}`}
          onClick={() => setActiveTab('inquire')}
        >
          <Mail size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
          Order
        </button>
      </div>

      {/* Tab Contents */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        
        {/* TAB 1: CUSTOMIZE */}
        {activeTab === 'customize' && options && (
          <div>
            {/* Strap Selection */}
            <div className="config-section">
              <h3 className="section-title">
                <span>01 // Strap Material</span>
                <span className="price-tag">
                  {currentConfig.strap?.price > 0 ? `+$${currentConfig.strap.price}` : 'Base'}
                </span>
              </h3>
              <div className="option-grid">
                {options.parts.strap.map((item) => (
                  <button
                    key={item.id}
                    className={`option-button ${currentConfig.strap?.id === item.id ? 'active' : ''}`}
                    onClick={() => onConfigChange('strap', item)}
                  >
                    <span className="color-dot" style={{ backgroundColor: item.hex }}></span>
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Case Selection */}
            <div className="config-section">
              <h3 className="section-title">
                <span>02 // Case Alloy</span>
                <span className="price-tag">
                  {currentConfig.case?.price > 0 ? `+$${currentConfig.case.price}` : 'Base'}
                </span>
              </h3>
              <div className="option-grid">
                {options.parts.case.map((item) => (
                  <button
                    key={item.id}
                    className={`option-button ${currentConfig.case?.id === item.id ? 'active' : ''}`}
                    onClick={() => onConfigChange('case', item)}
                  >
                    <span className="color-dot" style={{ backgroundColor: item.hex }}></span>
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bezel Selection */}
            <div className="config-section">
              <h3 className="section-title">
                <span>03 // Bezel Detail</span>
                <span className="price-tag">
                  {currentConfig.bezel?.price > 0 ? `+$${currentConfig.bezel.price}` : 'Base'}
                </span>
              </h3>
              <div className="option-grid">
                {options.parts.bezel.map((item) => (
                  <button
                    key={item.id}
                    className={`option-button ${currentConfig.bezel?.id === item.id ? 'active' : ''}`}
                    onClick={() => onConfigChange('bezel', item)}
                  >
                    <span className="color-dot" style={{ backgroundColor: item.hex }}></span>
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Accent Lights Selection */}
            <div className="config-section">
              <h3 className="section-title">
                <span>04 // LED Accent Glow</span>
                <span className="price-tag">Included</span>
              </h3>
              <div className="option-grid">
                {options.parts.lights.map((item) => (
                  <button
                    key={item.id}
                    className={`option-button ${currentConfig.lights?.id === item.id ? 'active' : ''}`}
                    onClick={() => onConfigChange('lights', item)}
                  >
                    <span className="color-dot" style={{ backgroundColor: item.hex, boxShadow: `0 0 8px ${item.hex}` }}></span>
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Screen Selection */}
            <div className="config-section">
              <h3 className="section-title">
                <span>05 // Interface Display</span>
                <span className="price-tag">Included</span>
              </h3>
              <div className="option-grid">
                {options.parts.screen.map((item) => (
                  <button
                    key={item.id}
                    className={`option-button ${currentConfig.screen?.id === item.id ? 'active' : ''}`}
                    onClick={() => onConfigChange('screen', item)}
                  >
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ENVIRONMENT */}
        {activeTab === 'environment' && options && (
          <div>
            {/* View Angle Preset */}
            <div className="config-section">
              <h3 className="section-title">Camera Angles</h3>
              <div className="option-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                <button
                  className={`option-button ${activeView === 'perspective' ? 'active' : ''}`}
                  onClick={() => onViewChange('perspective')}
                  style={{ justifyContent: 'center' }}
                >
                  3D View
                </button>
                <button
                  className={`option-button ${activeView === 'front' ? 'active' : ''}`}
                  onClick={() => onViewChange('front')}
                  style={{ justifyContent: 'center' }}
                >
                  Dial Face
                </button>
                <button
                  className={`option-button ${activeView === 'side' ? 'active' : ''}`}
                  onClick={() => onViewChange('side')}
                  style={{ justifyContent: 'center' }}
                >
                  Side
                </button>
              </div>
            </div>

            {/* Lighting presets */}
            <div className="config-section">
              <h3 className="section-title">Environment Presets</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {options.environments.map((env) => (
                  <button
                    key={env.id}
                    className={`option-button ${activeEnv === env.id ? 'active' : ''}`}
                    onClick={() => onEnvChange(env.id)}
                    style={{ width: '100%', padding: '16px' }}
                  >
                    <span 
                      className="color-dot" 
                      style={{ 
                        backgroundColor: env.bg, 
                        width: '18px', 
                        height: '18px',
                        border: '2px solid rgba(255,255,255,0.2)' 
                      }}
                    ></span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{env.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Rotation Controls */}
            <div className="config-section">
              <h3 className="section-title">Animations</h3>
              <button
                className={`option-button ${isAutoRotate ? 'active' : ''}`}
                onClick={onAutoRotateToggle}
                style={{ width: '100%', padding: '16px', display: 'flex', justifyContent: 'space-between' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <RotateCw size={18} className={isAutoRotate ? 'spin' : ''} />
                  <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>Auto Orbit Rotation</span>
                </div>
                <span>{isAutoRotate ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: SAVED DESIGNS */}
        {activeTab === 'saved' && (
          <div>
            <div style={{ padding: '24px 24px 0 24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                className="cyber-btn" 
                onClick={() => setShowSaveModal(true)}
                style={{ width: '100%' }}
              >
                <Save size={16} />
                Save Current Design
              </button>
            </div>

            <div className="saved-cards-list">
              <h3 className="section-title" style={{ padding: '0 0 8px 0', borderBottom: '1px solid var(--border-color)' }}>
                Saved Cyber-Vault ({savedDesigns.length})
              </h3>
              
              {savedDesigns.length === 0 ? (
                <div style={{ padding: '40px 0', textSelf: 'center', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <p>No designs saved yet.</p>
                  <p style={{ fontSize: '0.8rem', marginTop: '6px' }}>Configure your design and click save above.</p>
                </div>
              ) : (
                savedDesigns.map((design) => (
                  <div 
                    key={design.id} 
                    className="saved-card"
                    onClick={() => onLoadDesign(design.config)}
                  >
                    <div className="saved-card-info">
                      <h4>{design.name}</h4>
                      <p>{new Date(design.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span className="saved-card-price">
                        ${
                          299 + 
                          (design.config.strap?.price || 0) + 
                          (design.config.bezel?.price || 0) + 
                          (design.config.case?.price || 0)
                        }
                      </span>
                      <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: ORDER & INQUIRY */}
        {activeTab === 'inquire' && (
          <div style={{ padding: '24px' }}>
            <h3 className="section-title">Request Cybernetic Build</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: '1.4' }}>
              Configure your watch on the panels, then submit your details below. Our manufacturing division will craft this custom piece for you.
            </p>

            <form onSubmit={handleInquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase' }}>Full Name</label>
                <input 
                  type="text" 
                  className="cyber-input" 
                  placeholder="e.g. John Doe"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required 
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase' }}>Secure Email Address</label>
                <input 
                  type="email" 
                  className="cyber-input" 
                  placeholder="e.g. john@cybernet.net" 
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase' }}>Special Requirements</label>
                <textarea 
                  className="cyber-input" 
                  style={{ minHeight: '100px', resize: 'vertical' }}
                  placeholder="Tell us about wrist sizing, additional sensors, engraving, etc..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  required
                />
              </div>

              {inquiryStatus && (
                <div style={{ 
                  padding: '12px', 
                  borderRadius: '8px', 
                  fontSize: '0.85rem',
                  backgroundColor: inquiryStatus.success ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  border: `1px solid ${inquiryStatus.success ? '#22c55e' : '#ef4444'}`,
                  color: inquiryStatus.success ? '#4ade80' : '#f87171'
                }}>
                  {inquiryStatus.message}
                </div>
              )}

              <button type="submit" className="cyber-btn" style={{ width: '100%', marginTop: '8px' }}>
                Submit Customization Order
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Footer / Total Price Display */}
      <div style={{ 
        padding: '24px', 
        borderTop: '1px solid var(--border-color)', 
        background: 'rgba(2, 2, 5, 0.4)',
        borderBottomLeftRadius: '16px',
        borderBottomRightRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Estimated Cost</span>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-header)', color: 'var(--accent-cyan)' }} className="glow-text">
              ${calculateTotal()}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>INCLUDES LIFETIME</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: '#22c55e', fontWeight: 600 }}>
              <Shield size={12} />
              CELLULAR WARRANTY
            </div>
          </div>
        </div>
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="modal-backdrop">
          <div className="modal-content glass-panel">
            <div className="modal-header">
              <h3 className="glow-text">Save Configuration</h3>
              <button className="modal-close" onClick={() => setShowSaveModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSaveSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'uppercase' }}>
                  Configuration Name
                </label>
                <input 
                  type="text" 
                  className="cyber-input" 
                  placeholder="e.g. Neon Horizon Edition" 
                  value={newDesignName}
                  onChange={(e) => setNewDesignName(e.target.value)}
                  maxLength={30}
                  required
                  autoFocus
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  type="button" 
                  className="cyber-btn-secondary" 
                  style={{ flex: 1 }}
                  onClick={() => setShowSaveModal(false)}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="cyber-btn" 
                  style={{ flex: 1 }}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Confirm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
