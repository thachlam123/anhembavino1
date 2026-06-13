import type { MediaImage, MediaVideo } from './data/media';

export type ZoneKey = 'intro' | 'gallery' | 'video' | 'story' | 'contact';

export type ActiveMedia =
  | { type: 'image'; item: MediaImage; index: number }
  | { type: 'video'; item: MediaVideo; index: number }
  | null;

export type JoystickState = {
  x: number;
  y: number;
  active: boolean;
};

export type ZoneDefinition = {
  key: ZoneKey;
  label: string;
  hint: string;
  position: [number, number, number];
};
