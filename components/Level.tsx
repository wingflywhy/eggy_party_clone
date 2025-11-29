import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider, RapierRigidBody } from '@react-three/rapier';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useGame } from '../stores/useGame';

const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const floor1Material = new THREE.MeshStandardMaterial({ color: '#11faac' }); // Greenish
const floor2Material = new THREE.MeshStandardMaterial({ color: '#f7d75d' }); // Yellowish
const obstacleMaterial = new THREE.MeshStandardMaterial({ color: '#ff5757' }); // Red
const wallMaterial = new THREE.MeshStandardMaterial({ color: '#888888' });

interface BlockProps {
  position?: [number, number, number];
}

export function BlockStart({ position = [0, 0, 0] }: BlockProps) {
  return (
    <group position={position}>
      <Float floatIntensity={0.25} rotationIntensity={0.25}>
          <Text
            scale={0.5}
            maxWidth={0.25}
            lineHeight={0.75}
            textAlign="right"
            position={[0.75, 0.65, 0]}
            rotation-y={-0.25}
          >
            Eggy Party
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </Text>
      </Float>
      {/* Floor - Added Friction */}
      <RigidBody type="fixed" restitution={0.2} friction={1}>
        <mesh geometry={boxGeometry} material={floor1Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
      </RigidBody>
    </group>
  );
}

export function BlockSpinner({ position = [0, 0, 0] }: BlockProps) {
  const obstacle = useRef<RapierRigidBody>(null!);
  const [speed] = useState(() => (Math.random() + 0.5) * (Math.random() < 0.5 ? -1 : 1));

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const rotation = new THREE.Quaternion();
    rotation.setFromEuler(new THREE.Euler(0, time * speed, 0));
    obstacle.current.setNextKinematicRotation(rotation);
  });

  return (
    <group position={position}>
      <RigidBody type="fixed" restitution={0.2} friction={1}>
        <mesh geometry={boxGeometry} material={floor2Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
      </RigidBody>
      
      {/* Rotating Obstacle */}
      <RigidBody ref={obstacle} type="kinematicPosition" position={[0, 0.3, 0]} restitution={0.2} friction={0}>
        <mesh geometry={boxGeometry} material={obstacleMaterial} scale={[3.5, 0.3, 0.3]} castShadow receiveShadow />
      </RigidBody>
    </group>
  );
}

export function BlockLimbo({ position = [0, 0, 0] }: BlockProps) {
  const obstacle = useRef<RapierRigidBody>(null!);
  const [timeOffset] = useState(() => Math.random() * Math.PI * 2);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const y = Math.sin(time + timeOffset) + 1.15;
    obstacle.current.setNextKinematicTranslation({ x: position[0], y: position[1] + y, z: position[2] });
  });

  return (
    <group position={position}>
      <RigidBody type="fixed" restitution={0.2} friction={1}>
        <mesh geometry={boxGeometry} material={floor2Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
      </RigidBody>
      
      {/* Moving Up/Down Obstacle */}
      <RigidBody ref={obstacle} type="kinematicPosition" position={[0, 0.3, 0]} restitution={0.2} friction={0}>
        <mesh geometry={boxGeometry} material={obstacleMaterial} scale={[3.5, 0.3, 0.3]} castShadow receiveShadow />
      </RigidBody>
    </group>
  );
}

export function BlockAxe({ position = [0, 0, 0] }: BlockProps) {
  const obstacle = useRef<RapierRigidBody>(null!);
  const [timeOffset] = useState(() => Math.random() * Math.PI * 2);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const x = Math.sin(time + timeOffset) * 1.25;
    obstacle.current.setNextKinematicTranslation({ x: position[0] + x, y: position[1] + 0.75, z: position[2] });
  });

  return (
    <group position={position}>
       <RigidBody type="fixed" restitution={0.2} friction={1}>
        <mesh geometry={boxGeometry} material={floor2Material} position={[0, -0.1, 0]} scale={[4, 0.2, 4]} receiveShadow />
       </RigidBody>
       <RigidBody ref={obstacle} type="kinematicPosition" position={[0, 0.3, 0]} restitution={0.2} friction={0}>
        <mesh geometry={boxGeometry} material={obstacleMaterial} scale={[1.5, 1.5, 0.3]} castShadow receiveShadow />
      </RigidBody>
    </group>
  )
}

export function BlockEnd({ position = [0, 0, 0] }: BlockProps) {
  const endGame = useGame((state) => state.end);

  return (
    <group position={position}>
      <Text
          scale={1}
          position={[0, 2.25, 2]}
      >
        FINISH
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </Text>
      
      {/* Platform */}
      <RigidBody type="fixed" restitution={0.2} friction={1}>
        <mesh geometry={boxGeometry} material={floor1Material} position={[0, 0, 0]} scale={[4, 0.2, 4]} receiveShadow />
      </RigidBody>
      
      {/* Goal Sensor */}
      <RigidBody type="fixed" colliders={false} position={[0, 0.25, 0]} sensor onIntersectionEnter={endGame}>
         <CuboidCollider args={[1, 1, 1]} />
      </RigidBody>
    </group>
  );
}

function Bounds({ length = 1 }: { length: number }) {
  return (
    <RigidBody type="fixed" restitution={0.2} friction={1}>
      <mesh
        position={[2.15, 0.75, -(length * 2) + 2]}
        geometry={boxGeometry}
        material={wallMaterial}
        scale={[0.3, 1.5, 4 * length]}
        castShadow
      />
      <mesh
        position={[-2.15, 0.75, -(length * 2) + 2]}
        geometry={boxGeometry}
        material={wallMaterial}
        scale={[0.3, 1.5, 4 * length]}
        receiveShadow
      />
      <mesh
        position={[0, 0.75, -(length * 4) + 2]}
        geometry={boxGeometry}
        material={wallMaterial}
        scale={[4, 1.5, 0.3]}
        receiveShadow
      />
       <CuboidCollider 
        args={[2, 0.1, 2 * length]} 
        position={[0, -0.1, -(length * 2) + 2]} 
        restitution={0.2} 
        friction={1} 
      />
    </RigidBody>
  );
}

// Define default types outside component to prevent re-creation on every render
const defaultTypes = [BlockSpinner, BlockAxe, BlockLimbo];

export function Level({ count = 5, types = defaultTypes, seed = 0 }) {
    const blocks = useMemo(() => {
        const blocks = [];
        for (let i = 0; i < count; i++) {
            const type = types[Math.floor(Math.random() * types.length)];
            blocks.push(type);
        }
        return blocks;
    }, [count, types, seed]);

    return (
        <>
            <BlockStart position={[0, 0, 0]} />
            {blocks.map((Block, index) => (
                <Block key={index} position={[0, 0, -(index + 1) * 4]} />
            ))}
            <BlockEnd position={[0, 0, -(count + 1) * 4]} />
            <Bounds length={count + 2} />
        </>
    );
}