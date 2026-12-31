import { Platform } from 'react-native';

export const COLORS = {
  // Obsidian dark system
  obsidian: '#07080B',
  obsidianCard: '#080A0F',
  obsidianElevated: '#0E121B',
  obsidianSurface: '#141926',
  obsidianBorder: 'rgba(255,255,255,0.12)',
  obsidianBorderStrong: 'rgba(255,255,255,0.18)',

  // Light alabaster canvas system
  canvas: '#F5F6F8',
  canvasAlt: '#F4F5F7',
  canvasPure: '#FCFCFD',
  surface: '#FFFFFF',
  surfaceSub: '#F2F4F7',
  surfacePill: '#EAEDF2',
  border: '#E2E5EC',
  borderStrong: '#D5D9E2',
  borderSoft: '#EFF2F9',
  spine: '#DCE0E8',

  // Typography
  ink: '#0B0E14',
  ink2: '#3A4150',
  muted: '#687082',
  mist: '#969EAD',
  textDark: '#F8FAFC',
  textDarkMuted: '#CBD5E1',
  textDarkDim: '#94A3B8',

  // Accents
  indigo: '#3B48E8',
  indigoBright: '#6366F1',
  indigoLight: '#A5B4FC',
  indigoSoft: '#EEF0FF',
  indigoTint: 'rgba(59,72,232,0.24)',

  emerald: '#059669',
  emeraldBright: '#10B981',
  emeraldLight: '#6EE7B7',
  emeraldDark: '#065F46',
  emeraldBtn: '#047857',
  emeraldSoft: '#ECFDF5',
  emeraldBorder: '#A7F3D0',

  amber: '#B45309',
  amberText: '#92400E',
  amberSoft: '#FFFBEB',
  amberBorder: '#FDE68A',
  amberBright: '#FBBF24',

  rose: '#B91C1C',
  roseBright: '#E11D48',
  roseSoft: '#FEF2F2',
  roseBorder: '#FECACA',
} as const;

export const FONTS = {
  sans: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  }),
  mono: Platform.select({
    ios: 'Courier',
    android: 'monospace',
    default: '"JetBrains Mono", ui-monospace, monospace',
  }),
} as const;

export const RADIUS = {
  sm: 8,
  md: 11,
  lg: 14,
  xl: 18,
  xxl: 24,
  pill: 999,
} as const;
