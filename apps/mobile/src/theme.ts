export const colors = {
  /** Figma LUDI — white surfaces, teal→sky accent */
  white: '#FFFFFF',
  bg: '#FFFFFF',
  ink: '#111111',
  muted: '#8A8A8A',
  border: '#E5E7EB',
  teal: '#1ECFA0',
  sky: '#3DB8F0',
  tealDark: '#0F9F7E',
  navy: '#0C4A6E',
  danger: '#E11D48',
  chipBg: '#E8F6FF',
  sand: '#FFFFFF',
  success: '#16A34A',
} as const;

export const gradients = {
  brand: ['#1ECFA0', '#3DB8F0'] as const,
  brandSoft: ['#E6FFF7', '#E8F6FF'] as const,
} as const;

export const radii = {
  sm: 10,
  md: 14,
  lg: 18,
  pill: 999,
} as const;

export const brand = {
  name: 'Ludi',
  tagline: 'Reserve horários com extrema facilidade!',
} as const;

export const sportImages: Record<string, number> = {
  'futebol-society': require('../assets/figma/sport-fut-society.png'),
  futevolei: require('../assets/figma/sport-futevolei.png'),
  'beach-tennis': require('../assets/figma/sport-beach-tennis.png'),
  futsal: require('../assets/figma/sport-futsal.png'),
  volei: require('../assets/figma/sport-volei.png'),
  basquete: require('../assets/figma/sport-basquete.png'),
};
