// Design Tokens for Digital Real Estate Video

export const colors = {
  // Primary palette
  primary: '#3366FF',
  primaryLight: '#5C85FF',
  primaryDark: '#1A4AD4',

  // Secondary palette
  secondary: '#2D3748',
  secondaryLight: '#4A5568',
  secondaryDark: '#1A202C',

  // Accent
  accent: '#48BB78',
  accentLight: '#68D391',
  accentDark: '#38A169',

  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  gray: {
    50: '#F7FAFC',
    100: '#EDF2F7',
    200: '#E2E8F0',
    300: '#CBD5E0',
    400: '#A0AEC0',
    500: '#718096',
    600: '#4A5568',
    700: '#2D3748',
    800: '#1A202C',
    900: '#171923',
  },

  // Semantic colors
  success: '#48BB78',
  warning: '#ECC94B',
  error: '#F56565',
  info: '#4299E1',

  // Building colors
  wood: '#D4A574',
  woodDark: '#8B6914',
  metal: '#A0AEC0',
  metalDark: '#718096',
  brick: '#C53030',
  glass: '#90CDF4',
  concrete: '#CBD5E0',
  grass: '#68D391',
  sky: '#90CDF4',
  skyGradientTop: '#63B3ED',
  skyGradientBottom: '#BEE3F8',

  // Code editor colors
  codeBackground: '#1E1E1E',
  codeForeground: '#D4D4D4',
  codeKeyword: '#569CD6',
  codeString: '#CE9178',
  codeTag: '#4EC9B0',
  codeAttribute: '#9CDCFE',
  codeComment: '#6A9955',
  codeNumber: '#B5CEA8',
} as const;

export const fonts = {
  heading: 'Inter',
  body: 'Inter',
  code: 'JetBrains Mono',
} as const;

export const fontSizes = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
  '6xl': 60,
  '7xl': 72,
  '8xl': 96,
} as const;

export const fontWeights = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
  32: 128,
} as const;

export const borderRadius = {
  none: 0,
  sm: 2,
  base: 4,
  md: 6,
  lg: 8,
  xl: 12,
  '2xl': 16,
  '3xl': 24,
  full: 9999,
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
} as const;

// Video dimensions
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;
export const TOTAL_FRAMES = 18000;
