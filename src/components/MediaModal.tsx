import { AnimatePresence, motion } from 'framer-motion';
import { featuredImages, featuredVideos } from '../data/media';
import type { ActiveMedia } from '../types';

type MediaModalProps = {
  activeMedia: ActiveMedia;
  setActiveMedia: (media: ActiveMedia) => void;
};

export default function MediaModal({ activeMedia, setActiveMedia }: MediaModalProps) {
  const isImage = activeMedia?.type === 'image';
  const collection = isImage ? featuredImages : featuredVideos;

  const go = (direction: 1 | -1) => {
    if (!activeMedia || collection.length === 0) return;
    const nextIndex = (activeMedia.index + direction + collection.length) % collection.length;
    const nextItem = collection[nextIndex];
    if (isImage) {
      setActiveMedia({ type: 'image', item: nextItem as (typeof featuredImages)[number], index: nextIndex });
    } else {
      setActiveMedia({ type: 'video', item: nextItem as (typeof featuredVideos)[number], index: nextIndex });
    }
  };

  return (
    <AnimatePresence>
      {activeMedia && (
        <motion.div className="media-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            className="media-modal"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <button className="close-btn modal-close" onClick={() => setActiveMedia(null)} aria-label="Đóng">×</button>
            {activeMedia.type === 'image' ? (
              <img src={activeMedia.item.src} alt={activeMedia.item.title} loading="eager" />
            ) : (
              <video src={activeMedia.item.src} poster={activeMedia.item.thumbnail} controls playsInline autoPlay />
            )}
            <div className="media-info">
              <div>
                <p className="eyebrow">{activeMedia.type === 'image' ? 'Ảnh nổi bật' : 'Video nổi bật'}</p>
                <h3>{activeMedia.item.title}</h3>
                <p>{activeMedia.item.caption}</p>
              </div>
              <div className="media-controls">
                <button className="ghost-btn" onClick={() => go(-1)}>Trước</button>
                <span>{activeMedia.index + 1}/{collection.length}</span>
                <button className="ghost-btn" onClick={() => go(1)}>Tiếp</button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
