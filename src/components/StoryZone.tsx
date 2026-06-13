import { Float, Text } from '@react-three/drei';

const milestones = [
  {
    title: 'Khởi đầu',
    copy: 'Một nhóm anh em cùng thích núi rừng, tự do và những chuyến đi có kỷ niệm thật.'
  },
  {
    title: 'Những chuyến đi đầu tiên',
    copy: 'Đường đất, sương sớm, tiếng xe và những câu chuyện nối dài qua từng cung đường.'
  },
  {
    title: 'Khoảnh khắc đáng nhớ',
    copy: 'Ảnh và video được giữ lại như dấu mốc của tuổi trẻ, tình anh em và thiên nhiên.'
  },
  {
    title: 'Anh em và núi rừng',
    copy: 'Tinh thần gắn bó, tôn trọng thiên nhiên và cùng nhau tạo nên chất riêng Ba Vì.'
  },
  {
    title: 'Hành trình tiếp theo',
    copy: 'Không chỉ là xem lại, mà là tiếp tục khám phá, kết nối và viết thêm câu chuyện mới.'
  }
];

export default function StoryZone({ onOpenZone }: { onOpenZone: () => void }) {
  return (
    <group position={[-10, 0.08, 10]}>
      <Text position={[0, 2.65, -1.4]} fontSize={0.34} maxWidth={5} anchorX="center" anchorY="middle" color="#fff3c8">
        Timeline hành trình
      </Text>
      <mesh receiveShadow position={[0, 0.025, 0]} scale={[7.5, 0.05, 4.6]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#496638" roughness={1} />
      </mesh>
      <mesh receiveShadow position={[0, 0.06, 0]} scale={[6.6, 0.06, 1.25]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#8b633a" roughness={1} />
      </mesh>
      {milestones.map((milestone, index) => (
        <Float key={milestone.title} speed={1 + index * 0.08} floatIntensity={0.08} rotationIntensity={0.04}>
          <group position={[-3.1 + index * 1.55, 0.92 + (index % 2) * 0.45, index % 2 ? 0.9 : -0.92]} onClick={onOpenZone}>
            <mesh castShadow scale={[0.62, 1.2, 0.18]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={index % 2 ? '#6d4b2d' : '#83613b'} roughness={0.9} />
            </mesh>
            <mesh castShadow position={[0, 0.78, 0]} scale={[0.82, 0.42, 0.16]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#4a2d1c" roughness={0.86} />
            </mesh>
            <Text position={[0, 0.86, 0.095]} fontSize={0.085} maxWidth={0.72} textAlign="center" anchorX="center" anchorY="middle" color="#ffeec2">
              {milestone.title}
            </Text>
            <Text position={[0, 0.47, 0.105]} fontSize={0.052} maxWidth={0.75} textAlign="center" anchorX="center" anchorY="middle" color="#e6d3a5">
              {milestone.copy}
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}
