import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  MeshDistortMaterial, 
  Sphere, 
  ContactShadows,
  Environment,
  PresentationControls
} from '@react-three/drei';
import * as THREE from 'three';

const AbstractShape = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 100, 100]} scale={1.5}>
        <MeshDistortMaterial
          color="#8b5cf6"
          distort={0.4}
          speed={3}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
      
      <Float speed={5} rotationIntensity={2} floatIntensity={5}>
        <mesh position={[2, 1, 0]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#06b6d4" roughness={0.1} metalness={1} />
        </mesh>
      </Float>
      
      <Float speed={4} rotationIntensity={1} floatIntensity={4}>
        <mesh position={[-2, -1, 1]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color="#ec4899" roughness={0.1} metalness={1} />
        </mesh>
      </Float>
    </Float>
  );
};

const CharacterScene: React.FC = () => {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas 
        shadows={{ type: THREE.PCFShadowMap }} 
        dpr={[1, 2]} 
        camera={{ position: [0, 0, 5], fov: 50 }}
      >
        <ambientLight intensity={1.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={5} color="#8b5cf6" />
        
        <PresentationControls
          global
          config={{ mass: 2, tension: 500 }}
          snap={{ mass: 4, tension: 1500 }}
          rotation={[0, 0.3, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
        >
          <AbstractShape />
        </PresentationControls>

        <ContactShadows
          position={[0, -2.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2}
          far={4.5}
        />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default CharacterScene;
