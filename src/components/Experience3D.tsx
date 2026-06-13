import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, Preload, Stars } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { Vector3 } from 'three';
import ForestWorld from './ForestWorld';
import PlayerController from './PlayerController';
import GalleryZone from './GalleryZone';
import VideoZone from './VideoZone';
import StoryZone from './StoryZone';
import ContactZone from './ContactZone';
import ErrorBoundary from './ErrorBoundary';
import { featuredImages, featuredVideos } from '../data/media';
import { zones } from '../data/zones';
import type { ActiveMedia, JoystickState, ZoneKey } from '../types';

type Experience3DProps = {
  started: boolean;
  activePanel: ZoneKey | null;
  setActivePanel: (panel: ZoneKey | null) => void;
  setActiveMedia: (media: ActiveMedia) => void;
  setInteractable: (zone: ZoneKey | null) => void;
  soundEnabled: boolean;
  joystick: JoystickState;
  targetZone: ZoneKey | null;
  onTargetConsumed: () => void;
};

function AmbientAudio({ enabled, started }: { enabled: boolean; started: boolean }) {
  const contextRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);

  useEffect(() => {
    if (!enabled || !started) {
      nodesRef.current.forEach((node) => {
        try {
          node.disconnect();
        } catch {
          // node may already be disconnected
        }
      });
      nodesRef.current = [];
      if (contextRef.current) {
        void contextRef.current.close();
        contextRef.current = null;
      }
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const audioContext = new AudioContextClass();
    contextRef.current = audioContext;

    const master = audioContext.createGain();
    master.gain.value = 0.055;
    master.connect(audioContext.destination);

    const wind = audioContext.createOscillator();
    wind.type = 'sine';
    wind.frequency.value = 92;
    const windGain = audioContext.createGain();
    windGain.gain.value = 0.22;
    wind.connect(windGain);
    windGain.connect(master);
    wind.start();

    const chirp = () => {
      if (!contextRef.current) return;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(1200 + Math.random() * 1100, audioContext.currentTime);
      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, audioContext.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.32);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.34);
    };

    const interval = window.setInterval(chirp, 2200 + Math.random() * 900);
    nodesRef.current = [master, wind, windGain];

    return () => {
      window.clearInterval(interval);
      nodesRef.current.forEach((node) => {
        try {
          node.disconnect();
        } catch {
          // noop
        }
      });
      nodesRef.current = [];
      void audioContext.close();
      contextRef.current = null;
    };
  }, [enabled, started]);

  return null;
}

export default function Experience3D({
  started,
  setActivePanel,
  setActiveMedia,
  setInteractable,
  soundEnabled,
  joystick,
  targetZone,
  onTargetConsumed
}: Experience3DProps) {
  const playerPosition = useRef(new Vector3(0, 0, 0));
  const pendingTarget = useMemo(() => {
    if (!targetZone) return null;
    const target = zones.find((zone) => zone.key === targetZone);
    return target ? new Vector3(target.position[0], 0, target.position[2] - 2.5) : null;
  }, [targetZone]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'e') return;
      const current = playerPosition.current;
      const nearest = zones.find((zone) => current.distanceTo(new Vector3(zone.position[0], 0, zone.position[2])) < 4.2);
      if (nearest) setActivePanel(nearest.key);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setActivePanel]);

  return (
    <div className="canvas-wrap">
      <ErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 1.6]}
          camera={{ position: [0, 7, 12], fov: 48, near: 0.1, far: 120 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
        >
          <Suspense fallback={null}>
            <color attach="background" args={['#0a2018']} />
            <fog attach="fog" args={['#8ab59f', 14, 58]} />
            <ambientLight intensity={0.62} />
            <directionalLight castShadow position={[12, 18, 8]} intensity={2.25} color="#fff0c4" shadow-mapSize={[1024, 1024]} />
            <hemisphereLight args={['#dff3ff', '#274020', 0.7]} />
            <Stars radius={85} depth={28} count={900} factor={2} saturation={0} fade speed={0.25} />
            <Physics gravity={[0, -9.8, 0]}>
              <ForestWorld onOpenZone={setActivePanel} />
              <GalleryZone images={featuredImages} setActiveMedia={setActiveMedia} />
              <VideoZone videos={featuredVideos} setActiveMedia={setActiveMedia} />
              <StoryZone onOpenZone={() => setActivePanel('story')} />
              <ContactZone onOpenZone={() => setActivePanel('contact')} />
            </Physics>
            <PlayerController
              started={started}
              joystick={joystick}
              playerPosition={playerPosition}
              pendingTarget={pendingTarget}
              onTargetConsumed={onTargetConsumed}
              onNearZone={setInteractable}
            />
            <AdaptiveDpr pixelated />
            <Preload all />
          </Suspense>
        </Canvas>
      </ErrorBoundary>
      <AmbientAudio enabled={soundEnabled} started={started} />
    </div>
  );
}
