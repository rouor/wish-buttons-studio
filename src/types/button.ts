export type ThemeCategory =
  | 'sunshine'
  | 'botanical'
  | 'celestial'
  | 'crayon-kids'
  | 'ocean'
  | 'creatures'
  | 'earth'
  | 'healing'
  | 'lovely'
  | 'cartoon';

export type ButtonShape =
  | 'pill'
  | 'squircle'
  | 'cloud'
  | 'pebble'
  | 'stamp'
  | 'ticket'
  | 'bubble'
  | 'tag'
  | 'coin'
  | 'leaf'
  | 'scallop'
  | 'sticker'
  | 'arcade'
  | 'crayon-box'
  | 'bookmark'
  | 'split-pill'
  | 'stacked'
  | 'arch'
  | 'notebook'
  | 'floating-orb';

export type MimeticSilhouette =
  | 'sun'
  | 'suncloud'
  | 'rainbow-arc'
  | 'leaf'
  | 'flower'
  | 'clover'
  | 'star'
  | 'moon'
  | 'saturn'
  | 'kid-curly'
  | 'kid-pigtails'
  | 'kid-sprout'
  | 'shell'
  | 'whale'
  | 'boat'
  | 'cat'
  | 'bunny'
  | 'butterfly'
  | 'mountain'
  | 'acorn'
  | 'mushroom'
  | 'cloud'
  | 'teacup'
  | 'house'
  | 'heart'
  | 'balloon'
  | 'candy'
  | 'starburst'
  | 'crown'
  | 'speech';

export type MimeticFinish =
  | 'cartoon-bold'
  | 'crayon-sketch'
  | 'clay-soft'
  | 'kawaii-face'
  | 'watercolor-wash'
  | 'sticker-cut';

export type ButtonCraft =
  | 'flat-soft'
  | 'cartoon-ink'
  | 'crayon-wax'
  | 'clay-puff'
  | 'paper-press'
  | 'stitched'
  | 'watercolor'
  | 'sea-glass'
  | 'risograph'
  | 'woodblock'
  | 'starlight-tint'
  | 'chalk-soft';

export type ButtonMotion =
  | 'jelly'
  | 'lift'
  | 'wiggle'
  | 'press-3d'
  | 'bloom'
  | 'sway'
  | 'peek'
  | 'glow'
  | 'shimmer'
  | 'nod';

export type IconPosition = 'left' | 'right' | 'top' | 'badge' | 'only';

export interface PaletteSpec {
  bg: string;
  bg2: string;
  ink: string;
  accent: string;
  border: string;
  shadow: string;
  cheek?: string;
}

export interface WishButtonSpec {
  id: string;
  index: number;
  kind?: 'classic' | 'mimetic';
  name: string;
  label: string;
  sublabel?: string;
  category: ThemeCategory;
  shape: ButtonShape;
  silhouette?: MimeticSilhouette;
  finish?: MimeticFinish;
  craft: ButtonCraft;
  motion: ButtonMotion;
  motif: string;
  iconPosition: IconPosition;
  palette: PaletteSpec;
  tilt?: number;
  size?: 'sm' | 'md' | 'lg';
  sparkle?: boolean;
  blessing: string;
}

export interface ThemeMeta {
  id: ThemeCategory;
  name: string;
  enName: string;
  tagline: string;
  dotColor: string;
  softBg: string;
  inkColor: string;
  motif: string;
  keywords: string[];
}
