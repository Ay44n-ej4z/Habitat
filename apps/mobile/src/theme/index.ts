export const colors = {
  background: '#FCFDFB', // Milk white
  surface: '#000000',    // Solid black for cards
  surfaceHighlight: '#111111',
  primary: '#000000',    // Black accents
  primaryDark: '#222222',
  secondary: '#333333',
  text: '#000000',       // Dark text on light background
  textOnSurface: '#FFFFFF', // Light text on black cards
  textMuted: '#666666',
  danger: '#000000',     // Even danger is monochrome (or very dark)
  success: '#000000',
  warning: '#000000',
  border: '#E5E5E5',     // Light gray borders for subtle separation on milk white
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: '800' as const, color: colors.text, letterSpacing: -0.5 },
  h2: { fontSize: 24, fontWeight: '700' as const, color: colors.text },
  h3: { fontSize: 20, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 16, color: colors.text, lineHeight: 24 },
  bodySmall: { fontSize: 14, color: colors.textMuted, lineHeight: 20 },
  caption: { fontSize: 12, color: colors.textMuted },
  button: { fontSize: 16, fontWeight: '600' as const, color: '#fff' },
};

export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  glow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 12,
  },
};
