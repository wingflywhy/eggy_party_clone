import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { DirectionalLight } from 'three';

export default function Lights() {
  const light = useRef<DirectionalLight>(null!);

  useFrame((state) => {
    // Make the light follow the camera loosely for consistent shadows
    light.current.position.z = state.camera.position.z + 1 - 4;
    light.current.target.position.z = state.camera.position.z - 4;
    light.current.target.updateMatrixWorld();
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        ref={light}
        castShadow
        position={[4, 4, 1]}
        intensity={1.5}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={10}
        shadow-camera-top={10}
        shadow-camera-right={10}
        shadow-camera-bottom={-10}
        shadow-camera-left={-10}
      />
      <hemisphereLight intensity={0.5} groundColor="#b9d5ff" color="#ffffff" />
    </>
  );
}