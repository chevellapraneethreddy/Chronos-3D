import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Ensure the data directory and file exist
const DATA_DIR = path.join(__dirname, 'data');
const CONFIGS_FILE = path.join(DATA_DIR, 'saved_configs.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(CONFIGS_FILE)) {
  fs.writeFileSync(CONFIGS_FILE, JSON.stringify([], null, 2));
}

// Available customization options data
const CUSTOMIZATION_OPTIONS = {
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

// API Endpoints

// 1. Get Customization Config
app.get('/api/config', (req, res) => {
  res.json(CUSTOMIZATION_OPTIONS);
});

// 2. Get Saved Designs
app.get('/api/saved-designs', (req, res) => {
  try {
    const data = fs.readFileSync(CONFIGS_FILE, 'utf8');
    const configs = JSON.parse(data);
    res.json(configs);
  } catch (error) {
    console.error('Error reading saved designs:', error);
    res.status(500).json({ error: 'Failed to retrieve saved designs' });
  }
});

// 3. Save a Custom Design
app.post('/api/save', (req, res) => {
  try {
    const newDesign = req.body;
    if (!newDesign.name || !newDesign.config) {
      return res.status(400).json({ error: 'Invalid design configuration data' });
    }

    const data = fs.readFileSync(CONFIGS_FILE, 'utf8');
    const configs = JSON.parse(data);

    const designToSave = {
      id: Date.now().toString(),
      name: newDesign.name,
      config: newDesign.config,
      createdAt: new Date().toISOString()
    };

    configs.push(designToSave);
    fs.writeFileSync(CONFIGS_FILE, JSON.stringify(configs, null, 2));

    res.status(201).json({ message: 'Design saved successfully', design: designToSave });
  } catch (error) {
    console.error('Error saving design:', error);
    res.status(500).json({ error: 'Failed to save configuration' });
  }
});

// 4. Contact/Inquiry submission
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, message, designId } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please fill in all required fields' });
    }
    console.log(`[Contact Submission] from ${name} (${email}): ${message} (Design Ref: ${designId || 'none'})`);
    res.json({ success: true, message: 'Your inquiry has been received! Our cybernetics team will contact you shortly.' });
  } catch (error) {
    res.status(500).json({ error: 'Server error during submission' });
  }
});

// Serve frontend build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
