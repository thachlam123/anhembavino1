import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { useMemo, useRef } from 'react';
import { BufferGeometry, Float32BufferAttribute, Group, Points } from 'three';
import { zones } from '../data/zones';
import type { ZoneKey } from '../types';

type ForestWorldProps = {
  onOpenZone: (zone: ZoneKey) => void;
};

function seededRandom(seed: number) {
  let value = seed % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function Tree({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow receiveShadow position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.09, 0.14, 1.1, 7]} />
        <meshStandardMaterial color="#6b4527" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 1.28, 0]}>
        <coneGeometry args={[0.55, 1.35, 8]} />
        <meshStandardMaterial color="#224f35" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0, 1.95, 0]}>
        <coneGeometry args={[0.42, 1.05, 8]} />
        <meshStandardMaterial color="#2e6b44" roughness={0.86} />
      </mesh>
    </group>
  );
}

function MountainRange() {
  const mountains = useMemo(
    () => [
      { p: [-27, -0.3, -36], s: [8, 12, 8], c: '#24432e' },
      { p: [-14, -0.2, -39], s: [10, 15, 10], c: '#31533a' },
      { p: [1, -0.4, -42], s: [12, 17, 12], c: '#1e3a2a' },
      { p: [17, -0.5, -38], s: [9, 14, 9], c: '#2b4a34' },
      { p: [30, -0.3, -35], s: [7, 11, 7], c: '#345b3d' }
    ],
    []
  );

  return (
    <group>
      {mountains.map((mountain, index) => (
        <mesh key={index} receiveShadow position={mountain.p as [number, number, number]} scale={mountain.s as [number, number, number]}>
          <coneGeometry args={[1, 1.45, 7]} />
          <meshStandardMaterial color={mountain.c} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}

function GroundPath() {
  const segments = useMemo(
    () => [
      { p: [0, 0.025, 0], r: 0, s: [3.2, 0.05, 9] },
      { p: [-4, 0.03, -6], r: -0.55, s: [3.1, 0.05, 9] },
      { p: [-10, 0.035, -8.5], r: -1.25, s: [3, 0.05, 7.5] },
      { p: [4.6, 0.035, -6.4], r: 0.7, s: [3, 0.05, 9] },
      { p: [10, 0.035, -8.2], r: 1.35, s: [3, 0.05, 7] },
      { p: [8.4, 0.035, 5.2], r: -0.3, s: [3.1, 0.05, 11] },
      { p: [15, 0.035, 8.2], r: 1.18, s: [3.2, 0.05, 8.5] },
      { p: [-3.8, 0.035, 8.4], r: 0.55, s: [3, 0.05, 12] },
      { p: [-10, 0.035, 10.5], r: 1.32, s: [3.2, 0.05, 8] },
      { p: [0, 0.035, 17.5], r: 0, s: [3.3, 0.05, 9] }
    ],
    []
  );

  return (
    <group>
      {segments.map((segment, index) => (
        <mesh key={index} receiveShadow position={segment.p as [number, number, number]} rotation={[0, segment.r, 0]} scale={segment.s as [number, number, number]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#8a6139" roughness={1} />
        </mesh>
      ))}
      {Array.from({ length: 85 }).map((_, index) => {
        const t = index / 84;
        const x = Math.sin(t * Math.PI * 4.2) * 9.5 + Math.cos(t * 7) * 2;
        const z = -12 + t * 30;
        return (
          <mesh key={`stone-${index}`} castShadow receiveShadow position={[x, 0.08, z]} scale={0.12 + (index % 5) * 0.015}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={index % 2 ? '#8c8069' : '#6e654f'} roughness={0.92} />
          </mesh>
        );
      })}
    </group>
  );
}

function ZoneSign({ zone, onOpenZone }: { zone: (typeof zones)[number]; onOpenZone: (zone: ZoneKey) => void }) {
  return (
    <group position={[zone.position[0], 0, zone.position[2]]} onClick={() => onOpenZone(zone.key)}>
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.08}>
        <mesh castShadow position={[0, 1.8, 0]}>
          <boxGeometry args={[2.85, 0.92, 0.18]} />
          <meshStandardMaterial color="#805633" roughness={0.82} />
        </mesh>
        <mesh castShadow position={[-1.05, 0.86, 0]}>
          <cylinderGeometry args={[0.08, 0.11, 1.75, 8]} />
          <meshStandardMaterial color="#5c3a23" roughness={0.88} />
        </mesh>
        <mesh castShadow position={[1.05, 0.86, 0]}>
          <cylinderGeometry args={[0.08, 0.11, 1.75, 8]} />
          <meshStandardMaterial color="#5c3a23" roughness={0.88} />
        </mesh>
        <Text position={[0, 1.84, 0.11]} fontSize={0.23} maxWidth={2.4} textAlign="center" anchorX="center" anchorY="middle" color="#fff2c9">
          {zone.label}
        </Text>
        <Text position={[0, 1.48, 0.12]} fontSize={0.09} maxWidth={2.35} textAlign="center" anchorX="center" anchorY="middle" color="#e5d4a6">
          Nhấn E để xem
        </Text>
        <pointLight position={[0, 2.1, 0.5]} intensity={0.65} color="#ffc46b" distance={5} />
      </Float>
    </group>
  );
}

function CloudLayer() {
  const group = useRef<Group>(null);
  const clouds = useMemo(() => {
    const random = seededRandom(44);
    return Array.from({ length: 22 }, (_, index) => ({
      p: [random() * 58 - 29, 7 + random() * 3.2, random() * 42 - 29] as [number, number, number],
      s: 1.4 + random() * 2.2,
      o: 0.08 + random() * 0.08,
      k: index
    }));
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.position.x += delta * 0.08;
    if (group.current.position.x > 3) group.current.position.x = -3;
  });

  return (
    <group ref={group}>
      {clouds.map((cloud) => (
        <group key={cloud.k} position={cloud.p} scale={cloud.s}>
          {[0, 1, 2].map((n) => (
            <mesh key={n} position={[n * 0.36, Math.sin(n) * 0.08, 0]}>
              <sphereGeometry args={[0.62, 12, 8]} />
              <meshStandardMaterial color="#d7eadf" transparent opacity={cloud.o} depthWrite={false} roughness={1} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function LeafField() {
  const points = useRef<Points>(null);
  const geometry = useMemo(() => {
    const random = seededRandom(17);
    const positions: number[] = [];
    for (let i = 0; i < 140; i += 1) {
      positions.push(random() * 48 - 24, 0.8 + random() * 5.4, random() * 48 - 24);
    }
    const buffer = new BufferGeometry();
    buffer.setAttribute('position', new Float32BufferAttribute(positions, 3));
    return buffer;
  }, []);

  useFrame((_, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * 0.025;
    points.current.position.x = Math.sin(Date.now() * 0.0002) * 0.45;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial size={0.08} color="#d8a850" transparent opacity={0.42} depthWrite={false} />
    </points>
  );
}

export default function ForestWorld({ onOpenZone }: ForestWorldProps) {
  const trees = useMemo(() => {
    const random = seededRandom(9);
    const list: { p: [number, number, number]; s: number }[] = [];
    for (let index = 0; index < 96; index += 1) {
      const x = random() * 54 - 27;
      const z = random() * 54 - 27;
      if (Math.abs(x) < 3 && z > -13 && z < 21) continue;
      list.push({ p: [x, 0, z], s: 0.7 + random() * 1.1 });
    }
    return list;
  }, []);

  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <planeGeometry args={[76, 76, 40, 40]} />
          <meshStandardMaterial color="#315f3c" roughness={1} />
        </mesh>
      </RigidBody>
      <GroundPath />
      <MountainRange />
      {trees.map((tree, index) => (
        <Tree key={index} position={tree.p} scale={tree.s} />
      ))}
      {zones.map((zone) => (
        <ZoneSign key={zone.key} zone={zone} onOpenZone={onOpenZone} />
      ))}
      <CloudLayer />
      <LeafField />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, 0]}>
        <ringGeometry args={[7, 34, 96]} />
        <meshBasicMaterial color="#e9d19a" transparent opacity={0.055} depthWrite={false} />
      </mesh>
    </group>
  );
}
