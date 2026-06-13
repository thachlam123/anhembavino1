import { Float, Text, useTexture } from '@react-three/drei';
import type { MediaVideo } from '../data/media';
import type { ActiveMedia } from '../types';

type VideoZoneProps = {
  videos: MediaVideo[];
  setActiveMedia: (media: ActiveMedia) => void;
};

function CinemaCard({
  video,
  index,
  position,
  setActiveMedia
}: {
  video: MediaVideo;
  index: number;
  position: [number, number, number];
  setActiveMedia: (media: ActiveMedia) => void;
}) {
  const texture = useTexture(video.thumbnail);

  return (
    <Float speed={1.1 + index * 0.06} rotationIntensity={0.04} floatIntensity={0.08}>
      <group position={position} rotation={[0, -0.3 + index * 0.12, 0]}>
        <mesh castShadow position={[0, 0, -0.035]} scale={[1.62, 1.02, 0.08]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#49301f" roughness={0.82} />
        </mesh>
        <mesh
          castShadow
          receiveShadow
          position={[0, 0, 0.02]}
          scale={[1.44, 0.78, 1]}
          onClick={(event) => {
            event.stopPropagation();
            setActiveMedia({ type: 'video', item: video, index });
          }}
        >
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial map={texture} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.055]} scale={[0.22, 0.22, 0.02]}>
          <circleGeometry args={[1, 32]} />
          <meshStandardMaterial color="#fff4d2" transparent opacity={0.88} emissive="#ffc775" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0.03, 0, 0.07]} rotation={[0, 0, -Math.PI / 2]} scale={[0.09, 0.09, 0.09]}>
          <coneGeometry args={[1, 1.2, 3]} />
          <meshStandardMaterial color="#1f2d22" />
        </mesh>
        <Text position={[0, -0.55, 0.06]} fontSize={0.075} maxWidth={1.45} textAlign="center" anchorX="center" anchorY="middle" color="#ffe8b0">
          {video.title} • {video.duration}
        </Text>
      </group>
    </Float>
  );
}

export default function VideoZone({ videos, setActiveMedia }: VideoZoneProps) {
  const displayVideos = videos.slice(0, 5);
  const heroVideo = displayVideos[0];
  const heroTexture = useTexture(heroVideo?.thumbnail || '/assets/images/image-001.jpg');

  return (
    <group position={[15, 0.08, 8]}>
      <Text position={[0, 3.35, -1.8]} fontSize={0.36} maxWidth={6} anchorX="center" anchorY="middle" color="#fff2c8">
        Rạp chiếu ngoài trời
      </Text>
      <mesh receiveShadow position={[0, 0.01, 0]} scale={[7.8, 0.05, 6]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#314b30" roughness={1} />
      </mesh>
      <mesh castShadow position={[0, 1.65, -2.3]} scale={[4.4, 2.35, 0.12]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#54351f" roughness={0.78} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        position={[0, 1.65, -2.22]}
        scale={[4.02, 2.05, 1]}
        onClick={(event) => {
          event.stopPropagation();
          if (heroVideo) setActiveMedia({ type: 'video', item: heroVideo, index: 0 });
        }}
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial map={heroTexture} roughness={0.28} metalness={0.03} emissive="#201005" emissiveIntensity={0.08} />
      </mesh>
      <pointLight position={[0, 2.2, -1.2]} intensity={1.4} distance={8} color="#ffc877" />
      {displayVideos.slice(1).map((video, index) => (
        <CinemaCard key={video.id} video={video} index={index + 1} position={[-2.8 + index * 1.85, 0.92, 1.2]} setActiveMedia={setActiveMedia} />
      ))}
      {[-2.9, -1, 1, 2.9].map((x, index) => (
        <group key={index} position={[x, 0.14, 2.45]}>
          <mesh castShadow rotation={[0.15, 0, 0]} scale={[0.75, 0.12, 0.42]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#5e3d25" roughness={0.88} />
          </mesh>
          <mesh castShadow position={[0, -0.24, -0.12]} scale={[0.08, 0.48, 0.08]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#4b2c18" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
