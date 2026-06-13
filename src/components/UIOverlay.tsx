import { Dispatch, SetStateAction, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { zones } from '../data/zones';
import type { JoystickState, ZoneKey } from '../types';

type UIOverlayProps = {
  activePanel: ZoneKey | null;
  setActivePanel: (panel: ZoneKey | null) => void;
  interactable: ZoneKey | null;
  soundEnabled: boolean;
  setSoundEnabled: Dispatch<SetStateAction<boolean>>;
  counts: { images: number; videos: number; moments: number; brothers: string };
  setJoystick: Dispatch<SetStateAction<JoystickState>>;
  onNavigate: (zone: ZoneKey) => void;
};

function getZoneLabel(key: ZoneKey | null) {
  return zones.find((zone) => zone.key === key)?.label ?? '';
}

function MobileJoystick({ setJoystick }: { setJoystick: Dispatch<SetStateAction<JoystickState>> }) {
  const baseRef = useRef<HTMLDivElement | null>(null);
  const [thumb, setThumb] = useState({ x: 0, y: 0 });

  const update = (clientX: number, clientY: number) => {
    const base = baseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rawX = clientX - centerX;
    const rawY = clientY - centerY;
    const distance = Math.min(42, Math.hypot(rawX, rawY));
    const angle = Math.atan2(rawY, rawX);
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    setThumb({ x, y });
    setJoystick({ x: x / 42, y: y / 42, active: true });
  };

  return (
    <div
      ref={baseRef}
      className="joystick"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        update(event.clientX, event.clientY);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) update(event.clientX, event.clientY);
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture(event.pointerId);
        setThumb({ x: 0, y: 0 });
        setJoystick({ x: 0, y: 0, active: false });
      }}
      onPointerCancel={() => {
        setThumb({ x: 0, y: 0 });
        setJoystick({ x: 0, y: 0, active: false });
      }}
    >
      <span style={{ transform: `translate(${thumb.x}px, ${thumb.y}px)` }} />
    </div>
  );
}

function PanelContent({ panel, counts }: { panel: ZoneKey; counts: UIOverlayProps['counts'] }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const isValid = form.name.trim().length > 1 && form.phone.trim().length >= 8 && form.message.trim().length > 3;

  if (panel === 'intro') {
    return (
      <>
        <p className="eyebrow">Câu chuyện</p>
        <h2>Anh em Ba Vì</h2>
        <p>
          Anh em Ba Vì là nơi lưu giữ những khoảnh khắc, hành trình và câu chuyện của những người anh em gắn bó với núi rừng, thiên nhiên và những trải nghiệm đáng nhớ. Website này được tạo ra như một không gian 3D để người xem không chỉ xem ảnh, xem video, mà còn cảm nhận tinh thần tự do, đoàn kết và chất riêng của Anh em Ba Vì.
        </p>
        <div className="stat-grid">
          <div><strong>{counts.moments}+</strong><span>Khoảnh khắc đáng nhớ</span></div>
          <div><strong>05</strong><span>Hành trình đã đi</span></div>
          <div><strong>{counts.videos}</strong><span>Video nổi bật</span></div>
          <div><strong>{counts.brothers}</strong><span>Anh em đồng hành</span></div>
        </div>
      </>
    );
  }

  if (panel === 'gallery') {
    return (
      <>
        <p className="eyebrow">3D Gallery</p>
        <h2>Khung ảnh giữa rừng</h2>
        <p>
          Ảnh được đặt thành những khung gỗ trong không gian 3D. Hãy lái xe tới khu “Hình ảnh”, bấm trực tiếp vào từng khung để phóng to, xem next/prev và đóng bằng ESC.
        </p>
        <div className="panel-note">Đang dùng {counts.images} ảnh nổi bật từ gói media bạn đã gửi. Muốn thay ảnh chỉ cần đưa file mới vào <code>public/assets/images</code> và sửa <code>src/data/media.ts</code>.</div>
      </>
    );
  }

  if (panel === 'video') {
    return (
      <>
        <p className="eyebrow">Outdoor Cinema</p>
        <h2>Rạp chiếu giữa núi</h2>
        <p>
          Khu video được dựng như một rạp chiếu ngoài trời. Bấm vào màn hình lớn hoặc các thẻ video nổi để mở video player hiện đại, có thumbnail và animation overlay.
        </p>
        <div className="panel-note">Đã nhận {counts.videos} video nổi bật trong demo. File thật nằm trong <code>public/assets/videos</code>.</div>
      </>
    );
  }

  if (panel === 'story') {
    return (
      <>
        <p className="eyebrow">Story Timeline</p>
        <h2>Hành trình của anh em</h2>
        <ol className="story-list">
          <li><strong>Khởi đầu:</strong> Một nhóm anh em cùng thích núi rừng và những chuyến đi thật.</li>
          <li><strong>Những chuyến đi đầu tiên:</strong> Đường đất, sương sớm và tiếng cười nối dài.</li>
          <li><strong>Khoảnh khắc đáng nhớ:</strong> Ảnh, video và kỷ niệm được lưu lại.</li>
          <li><strong>Anh em và núi rừng:</strong> Tinh thần gắn bó, tự do và tôn trọng thiên nhiên.</li>
          <li><strong>Hành trình tiếp theo:</strong> Tiếp tục khám phá, kết nối và kể thêm câu chuyện mới.</li>
        </ol>
      </>
    );
  }

  return (
    <>
      <p className="eyebrow">Kết nối</p>
      <h2>Liên hệ Anh em Ba Vì</h2>
      <p>Để lại thông tin, form demo sẽ validate đẹp và hiển thị thông báo gửi thành công giả lập.</p>
      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (isValid) setSent(true);
        }}
      >
        <label>
          Họ tên
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Nhập họ tên" />
        </label>
        <label>
          Số điện thoại
          <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Nhập số điện thoại" />
        </label>
        <label>
          Nội dung
          <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Bạn muốn nhắn gì?" />
        </label>
        <button className="primary-btn" type="submit">Gửi liên hệ</button>
        {!isValid && <small>Điền đủ tên, số điện thoại và nội dung để gửi.</small>}
        {sent && <div className="success-msg">Đã gửi thành công. Anh em Ba Vì sẽ phản hồi sớm!</div>}
      </form>
    </>
  );
}

export default function UIOverlay({
  activePanel,
  setActivePanel,
  interactable,
  soundEnabled,
  setSoundEnabled,
  counts,
  setJoystick,
  onNavigate
}: UIOverlayProps) {
  const activeHint = useMemo(() => zones.find((zone) => zone.key === interactable)?.hint, [interactable]);

  return (
    <div className="ui-layer">
      <header className="topbar">
        <button className="brand" onClick={() => setActivePanel('intro')}>
          <span>ABV</span>
          <strong>Anh em Ba Vì</strong>
        </button>
        <nav>
          {zones.map((zone) => (
            <button
              key={zone.key}
              onClick={() => {
                setActivePanel(null);
                onNavigate(zone.key);
              }}
            >
              {zone.label}
            </button>
          ))}
        </nav>
        <button className="sound-btn" onClick={() => setSoundEnabled((value) => !value)}>
          {soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}
        </button>
      </header>

      <section className="hero-copy">
        <p className="eyebrow">Mini-game 3D interactive</p>
        <h1>Khám phá Anh em Ba Vì giữa rừng núi</h1>
        <p>Lái chiếc jeep nhỏ qua đường mòn, ghé biển gỗ để xem ảnh, video, câu chuyện và kết nối.</p>
        <div className="hero-actions">
          <button className="primary-btn" onClick={() => onNavigate('gallery')}>Xem ảnh</button>
          <button className="ghost-btn" onClick={() => onNavigate('video')}>Xem video</button>
        </div>
      </section>

      <AnimatePresence>
        {interactable && (
          <motion.div className="interaction-toast" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 18 }}>
            <strong>{getZoneLabel(interactable)}</strong>
            <span>{activeHint}</span>
            <kbd>E</kbd> để xem
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activePanel && (
          <motion.aside
            className="glass-panel"
            initial={{ opacity: 0, x: 40, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.98 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            <button className="close-btn" onClick={() => setActivePanel(null)} aria-label="Đóng panel">×</button>
            <PanelContent panel={activePanel} counts={counts} />
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="control-hints">
        <span>Desktop: WASD / Arrow để di chuyển</span>
        <span>E để tương tác</span>
        <span>ESC để đóng</span>
      </div>

      <div className="minimap">
        {zones.map((zone) => (
          <button key={zone.key} className={interactable === zone.key ? 'active' : ''} onClick={() => onNavigate(zone.key)}>
            <i />
            {zone.label}
          </button>
        ))}
      </div>

      <div className="mobile-controls">
        <MobileJoystick setJoystick={setJoystick} />
        <button className="interact-mobile" onClick={() => interactable && setActivePanel(interactable)}>E</button>
      </div>
    </div>
  );
}
