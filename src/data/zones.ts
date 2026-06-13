import type { ZoneDefinition } from '../types';

export const zones: ZoneDefinition[] = [
  {
    key: 'intro',
    label: 'Giới thiệu',
    hint: 'Câu chuyện của Anh em Ba Vì',
    position: [-12, 0, -8]
  },
  {
    key: 'gallery',
    label: 'Hình ảnh',
    hint: 'Triển lãm khung ảnh giữa rừng',
    position: [9, 0, -8]
  },
  {
    key: 'video',
    label: 'Video',
    hint: 'Rạp chiếu ngoài trời',
    position: [15, 0, 8]
  },
  {
    key: 'story',
    label: 'Hành trình',
    hint: 'Timeline trên con đường núi',
    position: [-10, 0, 10]
  },
  {
    key: 'contact',
    label: 'Liên hệ',
    hint: 'Khu trại kết nối cộng đồng',
    position: [0, 0, 18]
  }
];
