# Anh em Ba Vì | Hành trình rừng núi 3D

Website 3D interactive giới thiệu hình ảnh, video, hành trình và liên hệ của **Anh em Ba Vì**. Giao diện được dựng như một mini-game rừng núi: có xe jeep di chuyển, camera follow, biển gỗ tương tác, gallery ảnh 3D, rạp chiếu video ngoài trời, timeline hành trình và khu trại liên hệ.

## Công nghệ

- Vite + React + TypeScript
- Three.js qua React Three Fiber
- `@react-three/drei` cho Text 3D, loading, helper 3D
- `@react-three/rapier` cho nền physics/collider cố định
- Framer Motion cho animation overlay/modal
- CSS responsive + glassmorphism UI

## Cách chạy

```bash
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ Vite hiển thị, thường là:

```bash
http://localhost:5173
```

## Build production

```bash
npm run build
npm run preview
```

## Điều khiển

### Desktop

- `WASD` hoặc phím mũi tên: di chuyển xe jeep
- `E`: tương tác khi đến gần biển gỗ/khu vực
- `ESC`: đóng panel hoặc modal

### Mobile

- Joystick góc dưới trái để di chuyển
- Nút `E` góc dưới phải để tương tác

## Cấu trúc media

Toàn bộ ảnh/video từ file zip đã được đưa vào:

```txt
public/assets/images
public/assets/videos
public/assets/models
public/assets/audio
```

Dữ liệu đang được khai báo tại:

```txt
src/data/media.ts
```

Muốn thay ảnh/video, chỉ cần copy file mới vào đúng thư mục và cập nhật `src/data/media.ts`.

## Cấu trúc code chính

```txt
src/App.tsx
src/main.tsx
src/components/Experience3D.tsx
src/components/ForestWorld.tsx
src/components/PlayerController.tsx
src/components/GalleryZone.tsx
src/components/VideoZone.tsx
src/components/StoryZone.tsx
src/components/ContactZone.tsx
src/components/UIOverlay.tsx
src/components/MediaModal.tsx
src/data/media.ts
src/data/zones.ts
src/styles/global.css
```

## Ghi chú tối ưu

- Ảnh/video được load từ `public`, không import trực tiếp vào bundle JS.
- Gallery chỉ render 18 ảnh nổi bật và 12 ảnh trong không gian 3D để tránh lag.
- Video chỉ render thumbnail trong 3D, file MP4 chỉ chạy khi người dùng mở player.
- Canvas dùng DPR giới hạn và AdaptiveDpr để nhẹ hơn trên thiết bị yếu.
- Mobile có điều khiển cảm ứng và UI gọn hơn.

## Tùy biến nhanh

- Đổi text thương hiệu: `src/App.tsx`, `src/components/UIOverlay.tsx`, `src/components/PlayerController.tsx`
- Đổi vị trí khu vực: `src/data/zones.ts`
- Đổi ảnh/video nổi bật: `src/data/media.ts`
- Đổi màu giao diện: `src/styles/global.css`
