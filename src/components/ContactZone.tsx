import { Float, Text } from '@react-three/drei';

const socials = ['Facebook', 'TikTok', 'YouTube', 'Zalo', 'Email', 'Phone'];

export default function ContactZone({ onOpenZone }: { onOpenZone: () => void }) {
  return (
    <group position={[0, 0.08, 18]}>
      <Text position={[0, 2.85, -1.25]} fontSize={0.34} maxWidth={5} textAlign="center" anchorX="center" anchorY="middle" color="#fff3c8">
        Kết nối với Anh em Ba Vì
      </Text>
      <mesh receiveShadow position={[0, 0.025, 0]} scale={[7.8, 0.05, 5.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#2d5134" roughness={1} />
      </mesh>
      <group onClick={onOpenZone}>
        <mesh castShadow position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.82, 0.95, 0.26, 24]} />
          <meshStandardMaterial color="#50301e" roughness={0.9} />
        </mesh>
        {[0, 1, 2, 3].map((index) => (
          <mesh key={index} castShadow position={[Math.sin(index * Math.PI * 0.5) * 0.42, 0.35, Math.cos(index * Math.PI * 0.5) * 0.42]} rotation={[0.35, index * Math.PI * 0.5, 0]} scale={[0.18, 0.18, 0.8]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#6d3f22" roughness={0.88} />
          </mesh>
        ))}
        <mesh position={[0, 0.74, 0]}>
          <coneGeometry args={[0.45, 0.95, 7]} />
          <meshStandardMaterial color="#ff9c42" emissive="#ff5c18" emissiveIntensity={1.2} transparent opacity={0.78} />
        </mesh>
        <pointLight position={[0, 1.1, 0]} intensity={2.1} color="#ff9d45" distance={7} />
      </group>
      {socials.map((social, index) => {
        const angle = (index / socials.length) * Math.PI * 2;
        return (
          <Float key={social} speed={1.25 + index * 0.08} floatIntensity={0.12} rotationIntensity={0.06}>
            <group position={[Math.sin(angle) * 3.2, 1.05, Math.cos(angle) * 2.1]} rotation={[0, -angle + Math.PI, 0]} onClick={onOpenZone}>
              <mesh castShadow scale={[1.12, 0.55, 0.12]}>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="#785133" roughness={0.74} metalness={0.02} />
              </mesh>
              <Text position={[0, 0, 0.08]} fontSize={0.12} anchorX="center" anchorY="middle" color="#fff0c8">
                {social}
              </Text>
            </group>
          </Float>
        );
      })}
    </group>
  );
}
