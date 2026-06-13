import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Experience3D from './components/Experience3D';
import UIOverlay from './components/UIOverlay';
import MediaModal from './components/MediaModal';
import type { ActiveMedia, JoystickState, ZoneKey } from './types';
import { featuredImages, featuredVideos } from './data/media';

const defaultJoystick: JoystickState = { x: 0, y: 0, active: false };

function LoadingScreen({ progress, onStart }: { progress: number; onStart: () => void }) {
  const canStart = progress >= 100;

  return (
    <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.75 }}>
      <div className="loading-mist mist-a" />
      <div className="loading-mist mist-b" />
      <motion.div
        className="loading-card"
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <p className="eyebrow">3D Forest Journey</p>
        <h1>Anh em Ba Vì</h1>
        <p className="loading-copy">
          Đang mở đường mòn, dựng rừng, kéo sương núi và chuẩn bị những khung ảnh giữa thiên nhiên.
        </p>
        <div className="trail-loader" aria-label="Đang tải website">
          <span style={{ width: `${progress}%` }} />
          <i style={{ left: `calc(${progress}% - 12px)` }} />
        </div>
        <div className="loading-row">
          <span>{Math.round(progress)}%</span>
          <span>Rừng núi Ba Vì đang hiện ra</span>
        </div>
        <button className="primary-btn" disabled={!canStart} onClick={onStart}>
          {canStart ? 'Bắt đầu hành trình' : 'Đang chuẩn bị...'}
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [activePanel, setActivePanel] = useState<ZoneKey | null>(null);
  const [activeMedia, setActiveMedia] = useState<ActiveMedia>(null);
  const [interactable, setInteractable] = useState<ZoneKey | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [joystick, setJoystick] = useState<JoystickState>(defaultJoystick);
  const [targetZone, setTargetZone] = useState<ZoneKey | null>(null);

  const counts = useMemo(
    () => ({
      images: featuredImages.length,
      videos: featuredVideos.length,
      moments: Math.max(featuredImages.length + featuredVideos.length, 24),
      brothers: '10+'
    }),
    []
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((value) => Math.min(100, value + Math.random() * 12 + 6));
    }, 220);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePanel(null);
        setActiveMedia(null);
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <main className="app-shell">
      <Experience3D
        started={started}
        activePanel={activePanel}
        setActivePanel={setActivePanel}
        setActiveMedia={setActiveMedia}
        setInteractable={setInteractable}
        soundEnabled={soundEnabled}
        joystick={joystick}
        targetZone={targetZone}
        onTargetConsumed={() => setTargetZone(null)}
      />

      <AnimatePresence>
        {!started && <LoadingScreen progress={progress} onStart={() => setStarted(true)} />}
      </AnimatePresence>

      {started && (
        <UIOverlay
          activePanel={activePanel}
          setActivePanel={setActivePanel}
          interactable={interactable}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          counts={counts}
          setJoystick={setJoystick}
          onNavigate={setTargetZone}
        />
      )}

      <MediaModal activeMedia={activeMedia} setActiveMedia={setActiveMedia} />
    </main>
  );
}
