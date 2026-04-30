import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function VinylRecord() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[1, 1, 0.02, 64]} />
      <meshPhysicalMaterial
        color="#0a0a0a"
        roughness={0.3}
        metalness={0.1}
        clearcoat={1.0}
        clearcoatRoughness={0.2}
      />
    </mesh>
  );
}

function RecordGrooves() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0.001, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.95, 0.95, 0.005, 64]} />
      <meshPhysicalMaterial
        color="#111111"
        roughness={0.2}
        metalness={0.2}
        clearcoat={1.0}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

function Label() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Background
    ctx.fillStyle = '#1C1C1F';
    ctx.fillRect(0, 0, 512, 512);

    // Outer ring
    ctx.strokeStyle = '#FF3D00';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 256, 230, 0, Math.PI * 2);
    ctx.stroke();

    // Inner ring
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(256, 256, 180, 0, Math.PI * 2);
    ctx.stroke();

    // Text
    ctx.fillStyle = '#EAEAEA';
    ctx.font = 'bold 36px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('JFI', 256, 240);

    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillStyle = '#888892';
    ctx.fillText('FULL STACK', 256, 270);

    // Crosshair
    ctx.strokeStyle = '#3A3A3E';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(256, 30);
    ctx.lineTo(256, 482);
    ctx.moveTo(30, 256);
    ctx.lineTo(482, 256);
    ctx.stroke();

    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <mesh ref={meshRef} position={[0, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.28, 0.28, 0.01, 64]} />
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  );
}

function AlbumCover() {
  const texture = useMemo(() => {
    return new THREE.TextureLoader().load('/album-cover.jpg');
  }, []);

  return (
    <group position={[1.2, 0.7, -0.6]} rotation={[0, Math.PI / 6, 0]}>
      <mesh>
        <boxGeometry args={[0.12, 1.4, 1.4]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}

function Turntable() {
  return (
    <group>
      {/* Base */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[3, 0.1, 3]} />
        <meshPhysicalMaterial
          color="#1C1C1F"
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      {/* Platter rim */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.15, 1.15, 0.05, 64]} />
        <meshPhysicalMaterial
          color="#2A2A2E"
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Spindle */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.1, 16]} />
        <meshPhysicalMaterial
          color="#888892"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Tonearm base */}
      <mesh position={[1.1, -0.05, 1.1]}>
        <cylinderGeometry args={[0.15, 0.18, 0.12, 32]} />
        <meshPhysicalMaterial
          color="#2A2A2E"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Tonearm pivot */}
      <mesh position={[1.1, 0.05, 1.1]}>
        <cylinderGeometry args={[0.08, 0.08, 0.15, 16]} />
        <meshPhysicalMaterial
          color="#3A3A3E"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Tonearm */}
      <group position={[1.1, 0.12, 1.1]} rotation={[0, -0.3, 0]}>
        <mesh position={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.02, 0.02, 1.0, 8]} />
          <meshPhysicalMaterial
            color="#3A3A3E"
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
        {/* Headshell */}
        <mesh position={[0, -0.03, -1.0]}>
          <boxGeometry args={[0.08, 0.04, 0.15]} />
          <meshPhysicalMaterial
            color="#2A2A2E"
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
      </group>

      {/* Control buttons */}
      {[
        { pos: [-1.1, -0.08, -1.1], color: '#FF3D00' },
        { pos: [-0.7, -0.08, -1.1], color: '#00E5FF' },
        { pos: [-1.1, -0.08, -0.7], color: '#888892' },
      ].map((btn, i) => (
        <mesh key={i} position={btn.pos as [number, number, number]}>
          <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
          <meshPhysicalMaterial
            color={btn.color}
            roughness={0.2}
            metalness={0.8}
            emissive={btn.color}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <spotLight
        position={[0, 8, 0]}
        intensity={60}
        angle={0.6}
        penumbra={0.5}
        castShadow
        color="#ffffff"
      />
      <pointLight position={[-3, 2, -3]} intensity={10} color="#FF3D00" />
      <pointLight position={[3, 2, 3]} intensity={10} color="#00E5FF" />
    </>
  );
}

function Scene() {
  return (
    <>
      <Lighting />
      <group position={[0, 0, 0]}>
        <VinylRecord />
        <RecordGrooves />
        <Label />
        <Turntable />
        <AlbumCover />
      </group>
    </>
  );
}

export function VinylDeck() {
  return (
    <Canvas
      camera={{ position: [0, 3, 4], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  );
}
