import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Text, Center } from '@react-three/drei';
import * as THREE from 'three';

// 1. Hologram effect for the screen
function HologramMatrix({ color }) {
  const meshRef = useRef();
  
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.25;
    }
  });

  return (
    <group position={[0, 0.28, 0]}>
      {/* Outer rotating holographic rings */}
      <mesh ref={meshRef}>
        <torusGeometry args={[0.6, 0.02, 8, 32]} />
        <meshBasicMaterial 
          color={color} 
          wireframe 
          transparent 
          opacity={0.6} 
        />
      </mesh>
      
      {/* Inner hologram sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshBasicMaterial 
          color={color} 
          wireframe 
          transparent 
          opacity={0.4} 
        />
      </mesh>
      
      {/* Hologram scan beams */}
      <gridHelper args={[1.5, 10, color, color]} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </gridHelper>
    </group>
  );
}

// 2. Tactical HUD face
function TacticalHud({ color }) {
  const ticksRef = useRef();
  
  useFrame(({ clock }) => {
    if (ticksRef.current) {
      ticksRef.current.rotation.z = -clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <group position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Face background */}
      <mesh position={[0, 0, -0.01]}>
        <circleGeometry args={[0.7, 32]} />
        <meshBasicMaterial color="#02040a" />
      </mesh>

      {/* Radial grid lines */}
      <mesh ref={ticksRef}>
        <ringGeometry args={[0.5, 0.52, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.8} />
      </mesh>

      <mesh rotation={[0, 0, Math.PI / 4]}>
        <ringGeometry args={[0.3, 0.31, 4]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      {/* Grid lines */}
      <lineSegments>
        <edgesGeometry attach="geometry" args={[new THREE.CircleGeometry(0.65, 4)]} />
        <lineBasicMaterial color={color} transparent opacity={0.4} />
      </lineSegments>

      {/* HUD Texts */}
      <Text
        position={[0, 0.3, 0.01]}
        fontSize={0.08}
        color={color}
        font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mQoQDjQ14A2k18Uo97t92V2F6Zqg.woff"
      >
        ALT 842m
      </Text>
      <Text
        position={[0, -0.3, 0.01]}
        fontSize={0.08}
        color={color}
        font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mQoQDjQ14A2k18Uo97t92V2F6Zqg.woff"
      >
        SYS OK
      </Text>
    </group>
  );
}

// 3. Classic Neon clock hands
function ClassicNeonFace({ color }) {
  const hourRef = useRef();
  const minuteRef = useRef();
  const secondRef = useRef();

  useFrame(() => {
    const now = new Date();
    const hrs = now.getHours() % 12;
    const mins = now.getMinutes();
    const secs = now.getSeconds();
    const ms = now.getMilliseconds();

    if (hourRef.current) {
      hourRef.current.rotation.z = -((hrs * 30) + (mins * 0.5)) * (Math.PI / 180);
    }
    if (minuteRef.current) {
      minuteRef.current.rotation.z = -((mins * 6) + (secs * 0.1)) * (Math.PI / 180);
    }
    if (secondRef.current) {
      // Smooth sweeping seconds
      secondRef.current.rotation.z = -((secs * 6) + (ms * 0.006)) * (Math.PI / 180);
    }
  });

  return (
    <group position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Dial background */}
      <mesh>
        <circleGeometry args={[0.7, 32]} />
        <meshStandardMaterial color="#05070f" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Dial tick markers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const isQuarter = i % 3 === 0;
        return (
          <mesh 
            key={i} 
            position={[Math.sin(angle) * 0.58, Math.cos(angle) * 0.58, 0.01]}
            rotation={[0, 0, -angle]}
          >
            <boxGeometry args={[isQuarter ? 0.03 : 0.015, isQuarter ? 0.12 : 0.06, 0.01]} />
            <meshBasicMaterial color={isQuarter ? color : '#475569'} />
          </mesh>
        );
      })}

      {/* Hour hand */}
      <group ref={hourRef}>
        <mesh position={[0, 0.18, 0.02]}>
          <boxGeometry args={[0.04, 0.35, 0.01]} />
          <meshBasicMaterial color="#f8fafc" />
        </mesh>
      </group>

      {/* Minute hand */}
      <group ref={minuteRef}>
        <mesh position={[0, 0.24, 0.03]}>
          <boxGeometry args={[0.03, 0.5, 0.01]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>

      {/* Second hand */}
      <group ref={secondRef}>
        <mesh position={[0, 0.26, 0.04]}>
          <boxGeometry args={[0.01, 0.58, 0.01]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
      </group>

      {/* Center cap */}
      <mesh position={[0, 0, 0.05]}>
        <cylinderGeometry args={[0.06, 0.06, 0.02, 16]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

// 4. Watch Model Assembly
function SmartWatch({ config, isAutoRotate }) {
  const watchRef = useRef();

  // Subtle ambient floating motion
  useFrame(({ clock }) => {
    if (watchRef.current) {
      // Gentle floating/bobbing
      watchRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.8) * 0.05;
      
      // Auto-rotation if checked
      if (isAutoRotate) {
        watchRef.current.rotation.y = clock.getElapsedTime() * 0.15;
      }
    }
  });

  // Material helpers based on config
  const bezelMat = {
    metalness: config.bezel.finish === 'metal' ? 0.9 : config.bezel.finish === 'carbon' ? 0.2 : 0.1,
    roughness: config.bezel.finish === 'metal' ? 0.2 : config.bezel.finish === 'carbon' ? 0.7 : 0.9,
    color: config.bezel.hex
  };

  const caseMat = {
    metalness: 0.8,
    roughness: 0.3,
    color: config.case.hex
  };

  return (
    <group ref={watchRef} position={[0, 0, 0]} scale={[1.8, 1.8, 1.8]}>
      {/* STRAP TOP */}
      <group position={[0, 0, -1.05]} rotation={[-0.15, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.76, 0.16, 1.1]} />
          <meshStandardMaterial color={config.strap.hex} roughness={0.7} />
        </mesh>
        {/* Strap grooves/lines */}
        {[-0.3, 0, 0.3].map((z, idx) => (
          <mesh key={idx} position={[0, 0.085, z]}>
            <boxGeometry args={[0.6, 0.02, 0.04]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* STRAP BOTTOM */}
      <group position={[0, 0, 1.05]} rotation={[0.15, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.76, 0.16, 1.1]} />
          <meshStandardMaterial color={config.strap.hex} roughness={0.7} />
        </mesh>
        {/* Strap grooves */}
        {[-0.3, 0, 0.3].map((z, idx) => (
          <mesh key={idx} position={[0, 0.085, z]}>
            <boxGeometry args={[0.6, 0.02, 0.04]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* MAIN WATCH CASE BODY */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[0.85, 0.9, 0.3, 32]} />
        <meshStandardMaterial {...caseMat} />
      </mesh>

      {/* CASE BEZEL */}
      <mesh castShadow position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.82, 0.85, 0.08, 32]} />
        <meshStandardMaterial {...bezelMat} />
      </mesh>

      {/* Dial Ring (Inside the Bezel) */}
      <mesh position={[0, 0.18, 0]}>
        <ringGeometry args={[0.7, 0.76, 32]} />
        <meshStandardMaterial color="#0a0c14" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* SCREEN / DIAL FACES */}
      {config.screen.type === 'hologram' && <HologramMatrix color={config.lights.hex} />}
      {config.screen.type === 'digital' && <TacticalHud color={config.lights.hex} />}
      {config.screen.type === 'neon' && <ClassicNeonFace color={config.lights.hex} />}

      {/* GLOWING ACCENT SIDE STRIPS */}
      <group>
        {/* Left Glow */}
        <mesh position={[-0.88, 0, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.16, 8]} />
          <meshStandardMaterial 
            color={config.lights.hex} 
            emissive={config.lights.hex} 
            emissiveIntensity={2.5} 
          />
        </mesh>
        {/* Right Glow */}
        <mesh position={[0.88, 0, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.16, 8]} />
          <meshStandardMaterial 
            color={config.lights.hex} 
            emissive={config.lights.hex} 
            emissiveIntensity={2.5} 
          />
        </mesh>
      </group>

      {/* CROWN BUTTON */}
      <mesh position={[0.88, 0, 0.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.14, 16]} />
        <meshStandardMaterial color={config.bezel.hex} metalness={0.8} roughness={0.3} />
      </mesh>

      {/* EMBEDDED LIGHT SOURCES inside face */}
      <pointLight 
        position={[0, 0.5, 0]} 
        color={config.lights.hex} 
        intensity={1.2} 
        distance={2.5} 
      />
    </group>
  );
}

// 5. Environmental Lighting Presets
function EnvironmentLights({ type }) {
  if (type === 'neon') {
    return (
      <>
        <ambientLight intensity={0.15} />
        {/* Cyberpunk Purple Front Light */}
        <directionalLight position={[5, 3, 5]} color="#d946ef" intensity={1.5} castShadow />
        {/* Cyberpunk Blue Back Light */}
        <directionalLight position={[-5, 2, -5]} color="#06b6d4" intensity={2.0} />
        {/* Ambient Overhead Light */}
        <pointLight position={[0, 10, 0]} color="#7c3aed" intensity={1.0} />
      </>
    );
  }

  if (type === 'space') {
    return (
      <>
        <ambientLight intensity={0.05} />
        {/* Nebula Deep Blue Light */}
        <directionalLight position={[4, 5, 2]} color="#1d4ed8" intensity={1.0} />
        {/* Soft Red Side Fill */}
        <directionalLight position={[-4, 2, 3]} color="#be123c" intensity={0.8} />
        {/* Golden Backlight */}
        <pointLight position={[0, -5, -5]} color="#ca8a04" intensity={2.0} />
      </>
    );
  }

  // Default: Studio Dark
  return (
    <>
      <ambientLight intensity={0.4} />
      {/* High Key Studio White Light */}
      <directionalLight 
        position={[5, 10, 5]} 
        color="#f8fafc" 
        intensity={2.0} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
      />
      {/* Fill Light */}
      <directionalLight position={[-5, 5, -5]} color="#38bdf8" intensity={0.5} />
      {/* Rim Light */}
      <pointLight position={[0, 5, 2]} color="#ffffff" intensity={0.8} />
    </>
  );
}

// 6. Camera Adjuster Component
function CameraRig({ activeView }) {
  const { camera } = useThree();
  
  useFrame(() => {
    // Animate camera position smoothly depending on active view
    let targetPos = [0, 4, 6]; // Default angle
    
    if (activeView === 'front') targetPos = [0, 5.5, 0.01]; // Direct top view
    if (activeView === 'side') targetPos = [5, 1, 0];    // Profile side view
    if (activeView === 'detail') targetPos = [1.8, 1.8, 2.5]; // Macro closeup
    
    camera.position.lerp(new THREE.Vector3(...targetPos), 0.05);
  });
  
  return null;
}

// Main 3D Canvas export
export default function Watch3D({ config, activeEnv, activeView, isAutoRotate }) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 4, 6], fov: 45 }}
      style={{ background: 'transparent' }}
    >
      <fog attach="fog" args={[activeEnv === 'neon' ? '#03000a' : activeEnv === 'space' ? '#020205' : '#0b0f19', 8, 18]} />
      
      <EnvironmentLights type={activeEnv} />
      
      <SmartWatch config={config} isAutoRotate={isAutoRotate} />
      
      <CameraRig activeView={activeView} />

      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        minDistance={2.5}
        maxDistance={10}
        maxPolarAngle={Math.PI / 1.8} // Prevent rotating below floor
        makeDefault
      />

      <ContactShadows 
        position={[0, -0.6, 0]} 
        opacity={0.6} 
        scale={6} 
        blur={1.5} 
        far={1.5} 
      />
    </Canvas>
  );
}
