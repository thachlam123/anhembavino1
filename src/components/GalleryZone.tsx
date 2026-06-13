import { Float, Text, useTexture } from '@react-three/drei';
import { useMemo } from 'react';
import type { MediaImage } from '../data/media';
import type { ActiveMedia } from '../types';

type GalleryZoneProps = {
  images: MediaImage[];
  setActiveMedia: (media: ActiveMedia) => void;
};

function PhotoFrame({
  item,
  index,
  position,
  rotation,
  setActiveMedia
}: {
  item: MediaImage;
  index: number;
  position: [number, number, number];
  rotation: [number, number, number];
  setActiveMedia: (media: ActiveMedia) => void;
}) {
  const texture = useTexture(item.src);
  const size = useMemo(() => {
    const maxWidth = 1.95;
    const maxHeight = 1.32;
    let width = maxWidth;
    let height = width / item.aspect;
    if (height > maxHeight) {
      height = maxHeight;
      width = height * item.aspect;
    }
    return { width, height };
  }, [item.aspect]);

  return (
    <Float speed={1.3 + (index % 4) * 0.12} rotationIntensity={0.05} floatIntensity={0.12}>
      <group
        position={position}
        rotation={rotation}
        onClick={(event) => {
          event.stopPropagation();
          setActiveMedia({ type: 'image', item, index });
        }}
      >
        <mesh castShadow position={[0, 0, -0.045]} scale={[size.width + 0.22, size.height + 0.22, 0.08]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#724a28" roughness={0.82} />
        </mesh>
        <mesh castShadow receiveShadow position={[0, 0, 0.01]} scale={[size.width, size.height, 1]}>
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial map={texture} roughness={0.62} metalness={0.02} />
        </mesh>
        <mesh position={[0, -size.height / 2 - 0.18, 0.02]} scale={[size.width + 0.14, 0.18, 0.04]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#432717" roughness={0.9} />
        </mesh>
        <Text position={[0, -size.height / 2 - 0.18, 0.055]} fontSize={0.075} maxWidth={size.width} anchorX="center" anchorY="middle" color="#ffe9b2">
          {item.title}
        </Text>
      </group>
    </Float>
  );
}

export default function GalleryZone({ images, setActiveMedia }: GalleryZoneProps) {
  const displayImages = images.slice(0, 12);

  return (
    <group position={[9, 0.12, -8]}>
      <Text position={[0, 2.5, -1.2]} fontSize={0.34} maxWidth={5} anchorX="center" anchorY="middle" color="#fff2c4">
        Triển lãm ảnh giữa rừng
      </Text>
      <mesh receiveShadow position={[0, 0.025, -0.1]} scale={[7.2, 0.05, 5.2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#4b6d3c" roughness={1} />
      </mesh>
      {displayImages.map((image, index) => {
        const angle = (index / Math.max(displayImages.length - 1, 1)) * Math.PI * 1.4 - Math.PI * 0.7;
        const radius = 4.1;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius * 0.58;
        const y = 1.18 + (index % 3) * 0.16;
        return (
          <PhotoFrame
            key={image.id}
            item={image}
            index={index}
            position={[x, y, z]}
            rotation={[0, -angle + Math.PI, 0]}
            setActiveMedia={setActiveMedia}
          />
        );
      })}
    </group>
  );
}
