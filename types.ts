
export type MusicalKey = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export enum AppTab {
  VISUALIZER = 'visualizer',
  CHAT = 'chat',
  IMAGEN = 'imagen'
}

export type ScaleType = 'Major' | 'Minor' | 'Pentatonic' | 'Blues' | 'Dorian' | 'Phrygian' | 'Lydian' | 'Mixolydian' | 'Aeolian' | 'Locrian';

export interface TheoryRequest {
  root: MusicalKey;
  type: ScaleType | string;
  isChord: boolean;
}

export interface ImageSize {
  label: '1K' | '2K' | '4K';
  value: '1K' | '2K' | '4K';
}
