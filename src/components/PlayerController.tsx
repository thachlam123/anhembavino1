import { MutableRefObject, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Group, Vector3 } from 'three';
import { Text } from '@react-three/drei';
import { zones } from '../data/zones';
import type { JoystickState, ZoneKey } from '../types';

type PlayerControllerProps = {
  started: boolean;
  joystick: JoystickState;
  playerPosition: MutableRefObject<Vector3>;
  pendingTarget: Vector3 | null;
  onTargetConsumed: () => void;
  onNearZone: (zone: ZoneKey | null) => void;
};

const tempVector = new Vector3();
const cameraTarget = new Vector3();
const zoneVector = new Vector3();

function useKeyboard() {
  const keys = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      keys.current[event.key.toLowerCase()] = true;
    };
    const up = (event: KeyboardEvent) => {
      keys.current[event.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  return keys;
}

function JeepModel() {
  const wheelMaterial = useMemo(() => ({ color: '#151515', roughness: 0.75 }), []);

  return (
    <group>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[1.25, 0.45, 1.95]} />
        <meshStandardMaterial color="#d98b3a" roughness={0.5} metalness={0.08} />
      </mesh>
      <mesh castShadow position={[0, 0.86, -0.12]}>
        <boxGeometry args={[0.92, 0.42, 0.9]} />
        <meshStandardMaterial color="#315d48" roughness={0.55} metalness={0.05} />
      </mesh>
      <mesh castShadow position={[0, 1.13, -0.12]} rotation={[0.06, 0, 0]}>
        <boxGeometry args={[1.05, 0.08, 1.05]} />
        <meshStandardMaterial color="#f3d18b" roughness={0.42} />
      </mesh>
      {[[-0.72, 0.28, 0.7], [0.72, 0.28, 0.7], [-0.72, 0.28, -0.72], [0.72, 0.28, -0.72]].map((position, index) => (
        <mesh key={index} castShadow position={position as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.2, 24]} />
          <meshStandardMaterial {...wheelMaterial} />
        </mesh>
      ))}
      <mesh castShadow position={[0, 0.73, 1.03]}>
        <boxGeometry args={[0.84, 0.18, 0.08]} />
        <meshStandardMaterial color="#f7e7bb" emissive="#f4b35a" emissiveIntensity={0.3} />
      </mesh>
      <Text
        position={[0, 1.44, 0]}
        rotation={[-0.35, 0, 0]}
        fontSize={0.18}
        maxWidth={2}
        anchorX="center"
        anchorY="middle"
        color="#fff6d6"
        outlineWidth={0.01}
        outlineColor="#24422f"
      >
        Anh em Ba Vì
      </Text>
    </group>
  );
}

export default function PlayerController({
  started,
  joystick,
  playerPosition,
  pendingTarget,
  onTargetConsumed,
  onNearZone
}: PlayerControllerProps) {
  const group = useRef<Group>(null);
  const keys = useKeyboard();
  const { camera } = useThree();
  const velocity = useRef(new Vector3());
  const lastZone = useRef<ZoneKey | null>(null);

  useFrame((_, delta) => {
    if (!group.current) return;

    const current = group.current.position;
    tempVector.set(0, 0, 0);

    if (pendingTarget) {
      tempVector.copy(pendingTarget).sub(current);
      if (tempVector.length() > 0.15) {
        tempVector.normalize().multiplyScalar(4.6);
      } else {
        onTargetConsumed();
        tempVector.set(0, 0, 0);
      }
    } else if (started) {
      const input = keys.current;
      if (input.w || input.arrowup) tempVector.z -= 1;
      if (input.s || input.arrowdown) tempVector.z += 1;
      if (input.a || input.arrowleft) tempVector.x -= 1;
      if (input.d || input.arrowright) tempVector.x += 1;

      if (joystick.active) {
        tempVector.x += joystick.x;
        tempVector.z += joystick.y;
      }

      if (tempVector.lengthSq() > 0.001) tempVector.normalize().multiplyScalar(6);
    }

    velocity.current.lerp(tempVector, 1 - Math.pow(0.001, delta));
    current.addScaledVector(velocity.current, delta);
    current.x = Math.max(-25, Math.min(25, current.x));
    current.z = Math.max(-24, Math.min(24, current.z));
    current.y = 0.05;

    if (velocity.current.lengthSq() > 0.02) {
      const targetRotation = Math.atan2(velocity.current.x, velocity.current.z);
      group.current.rotation.y += (targetRotation - group.current.rotation.y) * Math.min(1, delta * 7);
    }

    playerPosition.current.copy(current);

    let nearest: ZoneKey | null = null;
    let nearestDistance = Infinity;
    for (const zone of zones) {
      zoneVector.set(zone.position[0], 0, zone.position[2]);
      const distance = current.distanceTo(zoneVector);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = zone.key;
      }
    }

    const active = nearestDistance < 4.2 ? nearest : null;
    if (active !== lastZone.current) {
      lastZone.current = active;
      onNearZone(active);
    }

    cameraTarget.set(current.x, current.y + 4.8, current.z + 8.4);
    camera.position.lerp(cameraTarget, 1 - Math.pow(0.00005, delta));
    camera.lookAt(current.x, current.y + 0.95, current.z - 1.8);
  });

  return (
    <group ref={group} position={[0, 0.05, 0]}>
      <JeepModel />
      <pointLight position={[0, 1.2, 1.4]} intensity={0.75} color="#ffd28a" distance={6} />
    </group>
  );
}
